from fastapi import FastAPI, APIRouter, HTTPException, Depends, Query
from fastapi.security import OAuth2PasswordBearer
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os, logging, uuid, re
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timedelta, timezone
import jwt
from passlib.context import CryptContext

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ.get('JWT_SECRET', 'dev-secret')
JWT_ALG = 'HS256'
JWT_EXP_HOURS = 24 * 7
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@ldmmoveis.com')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')

pwd_ctx = CryptContext(schemes=['bcrypt'], deprecated='auto')
oauth2 = OAuth2PasswordBearer(tokenUrl='/api/auth/login')

app = FastAPI()
api = APIRouter(prefix='/api')


class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str
    name: str
    description: str = ''
    image: str
    category: str
    subcategory: Optional[str] = None
    sku: Optional[str] = None
    stock: int = 0
    featured: bool = False
    active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ProductIn(BaseModel):
    name: str
    slug: Optional[str] = None
    description: str = ''
    image: str
    category: str
    subcategory: Optional[str] = None
    sku: Optional[str] = None
    stock: int = 0
    featured: bool = False
    active: bool = True


class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    product_id: Optional[str] = None
    product_name: Optional[str] = None
    source: str = 'contact'
    status: str = 'new'
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LeadIn(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    product_id: Optional[str] = None
    product_name: Optional[str] = None
    source: str = 'contact'


class LoginIn(BaseModel):
    email: str
    password: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = 'bearer'
    email: str


def create_token(email: str) -> str:
    payload = {
        'sub': email,
        'exp': datetime.now(timezone.utc) + timedelta(hours=JWT_EXP_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)


def current_admin(token: str = Depends(oauth2)) -> str:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
        email = payload.get('sub')
        if email != ADMIN_EMAIL:
            raise HTTPException(401, 'Não autorizado')
        return email
    except jwt.PyJWTError:
        raise HTTPException(401, 'Token inválido ou expirado')


@api.post('/auth/login', response_model=TokenOut)
async def login(body: LoginIn):
    if body.email != ADMIN_EMAIL or body.password != ADMIN_PASSWORD:
        raise HTTPException(401, 'Credenciais inválidas')
    return TokenOut(access_token=create_token(body.email), email=body.email)


@api.get('/auth/me')
async def me(email: str = Depends(current_admin)):
    return {'email': email, 'role': 'admin'}


def slugify(s: str) -> str:
    s = s.lower().strip()
    for a, b in [('á','a'),('à','a'),('â','a'),('ã','a'),('é','e'),('ê','e'),('í','i'),('ó','o'),('ô','o'),('õ','o'),('ú','u'),('ç','c')]:
        s = s.replace(a, b)
    s = re.sub(r'[^a-z0-9]+', '-', s)
    return s.strip('-')


def _clean(doc: dict) -> dict:
    doc.pop('_id', None)
    return doc


CATEGORIES = [
    {'slug': 'escritorio', 'label': 'Móveis para Escritório'},
    {'slug': 'cadeiras-corporativas', 'label': 'Cadeiras Corporativas'},
    {'slug': 'cadeiras-tela', 'label': 'Cadeiras em Tela'},
    {'slug': 'residencial', 'label': 'Residencial'},
    {'slug': 'cozinhas', 'label': 'Cozinhas Moduladas'},
    {'slug': 'cadeiras-residenciais', 'label': 'Cadeiras Residenciais'},
    {'slug': 'quartos', 'label': 'Quartos & Roupeiros'},
    {'slug': 'mesas', 'label': 'Mesas & Jantar'},
    {'slug': 'outros', 'label': 'Outros'},
]


@api.get('/categories')
async def list_categories():
    out = []
    for c in CATEGORIES:
        count = await db.products.count_documents({'category': c['slug'], 'active': True})
        out.append({**c, 'count': count})
    return out


@api.get('/products')
async def list_products(
    category: Optional[str] = None,
    featured: Optional[bool] = None,
    q: Optional[str] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(24, ge=1, le=100),
):
    filt = {'active': True}
    if category and category != 'all':
        filt['category'] = category
    if featured is not None:
        filt['featured'] = featured
    if q:
        filt['name'] = {'$regex': q, '$options': 'i'}
    skip = (page - 1) * limit
    total = await db.products.count_documents(filt)
    cursor = db.products.find(filt).sort('created_at', -1).skip(skip).limit(limit)
    items = [_clean(d) for d in await cursor.to_list(length=limit)]
    return {'items': items, 'total': total, 'page': page, 'limit': limit, 'pages': (total + limit - 1) // limit}


@api.get('/products/{slug}')
async def get_product(slug: str):
    doc = await db.products.find_one({'slug': slug})
    if not doc:
        raise HTTPException(404, 'Produto não encontrado')
    return _clean(doc)


@api.post('/leads')
async def create_lead(body: LeadIn):
    lead = Lead(**body.dict())
    doc = lead.dict()
    await db.leads.insert_one(doc)
    return _clean(doc)


@api.get('/admin/leads')
async def list_leads(_: str = Depends(current_admin), status: Optional[str] = None):
    filt = {}
    if status:
        filt['status'] = status
    cursor = db.leads.find(filt).sort('created_at', -1).limit(500)
    return [_clean(d) for d in await cursor.to_list(length=500)]


@api.patch('/admin/leads/{lead_id}')
async def update_lead(lead_id: str, body: dict, _: str = Depends(current_admin)):
    allowed = {k: v for k, v in body.items() if k in ('status', 'name', 'phone', 'message')}
    await db.leads.update_one({'id': lead_id}, {'$set': allowed})
    doc = await db.leads.find_one({'id': lead_id})
    if not doc:
        raise HTTPException(404, 'Lead não encontrado')
    return _clean(doc)


@api.delete('/admin/leads/{lead_id}')
async def delete_lead(lead_id: str, _: str = Depends(current_admin)):
    r = await db.leads.delete_one({'id': lead_id})
    return {'deleted': r.deleted_count}


@api.post('/admin/products')
async def create_product(body: ProductIn, _: str = Depends(current_admin)):
    slug = body.slug or slugify(body.name)
    base = slug
    i = 1
    while await db.products.find_one({'slug': slug}):
        slug = f"{base}-{i}"
        i += 1
    p = Product(**{**body.dict(), 'slug': slug})
    await db.products.insert_one(p.dict())
    return _clean(p.dict())


@api.patch('/admin/products/{product_id}')
async def update_product(product_id: str, body: dict, _: str = Depends(current_admin)):
    allowed_keys = {'name', 'description', 'image', 'category', 'subcategory', 'sku', 'stock', 'featured', 'active'}
    upd = {k: v for k, v in body.items() if k in allowed_keys}
    await db.products.update_one({'id': product_id}, {'$set': upd})
    doc = await db.products.find_one({'id': product_id})
    if not doc:
        raise HTTPException(404, 'Produto não encontrado')
    return _clean(doc)


@api.delete('/admin/products/{product_id}')
async def delete_product(product_id: str, _: str = Depends(current_admin)):
    r = await db.products.delete_one({'id': product_id})
    return {'deleted': r.deleted_count}


@api.get('/admin/stats')
async def stats(_: str = Depends(current_admin)):
    total_products = await db.products.count_documents({})
    active_products = await db.products.count_documents({'active': True})
    total_leads = await db.leads.count_documents({})
    new_leads = await db.leads.count_documents({'status': 'new'})
    return {'total_products': total_products, 'active_products': active_products, 'total_leads': total_leads, 'new_leads': new_leads}


class Post(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str
    title: str
    excerpt: str = ''
    content: str
    cover: str = ''
    category: str = 'dicas'
    author: str = 'Equipe LDM'
    tags: List[str] = []
    meta_description: str = ''
    keywords: str = ''
    published: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class PostIn(BaseModel):
    title: str
    slug: Optional[str] = None
    excerpt: str = ''
    content: str
    cover: str = ''
    category: str = 'dicas'
    author: str = 'Equipe LDM'
    tags: List[str] = []
    meta_description: str = ''
    keywords: str = ''
    published: bool = True


BLOG_CATEGORIES = [
    {'slug': 'decoracao', 'label': 'Decoração'},
    {'slug': 'ergonomia', 'label': 'Ergonomia'},
    {'slug': 'escritorio', 'label': 'Escritório'},
    {'slug': 'relacionamentos', 'label': 'Relacionamentos'},
    {'slug': 'dicas', 'label': 'Dicas Gerais'},
]


@api.get('/blog/categories')
async def blog_categories():
    return BLOG_CATEGORIES


@api.get('/blog')
async def blog_list(category: Optional[str] = None, q: Optional[str] = None, page: int = Query(1, ge=1), limit: int = Query(12, ge=1, le=50)):
    filt = {'published': True}
    if category and category != 'all':
        filt['category'] = category
    if q:
        filt['title'] = {'$regex': q, '$options': 'i'}
    skip = (page - 1) * limit
    total = await db.posts.count_documents(filt)
    cursor = db.posts.find(filt).sort('created_at', -1).skip(skip).limit(limit)
    items = [_clean(d) for d in await cursor.to_list(length=limit)]
    return {'items': items, 'total': total, 'page': page, 'pages': (total + limit - 1) // limit}


@api.get('/blog/{slug}')
async def blog_get(slug: str):
    doc = await db.posts.find_one({'slug': slug, 'published': True})
    if not doc:
        raise HTTPException(404, 'Post não encontrado')
    return _clean(doc)


@api.post('/admin/posts')
async def admin_create_post(body: PostIn, _: str = Depends(current_admin)):
    slug = body.slug or slugify(body.title)
    base = slug; i = 1
    while await db.posts.find_one({'slug': slug}):
        slug = f"{base}-{i}"; i += 1
    p = Post(**{**body.dict(), 'slug': slug})
    await db.posts.insert_one(p.dict())
    return _clean(p.dict())


@api.get('/admin/posts')
async def admin_list_posts(_: str = Depends(current_admin)):
    cursor = db.posts.find().sort('created_at', -1).limit(200)
    return [_clean(d) for d in await cursor.to_list(length=200)]


@api.patch('/admin/posts/{post_id}')
async def admin_update_post(post_id: str, body: dict, _: str = Depends(current_admin)):
    allowed = {'title', 'excerpt', 'content', 'cover', 'category', 'author', 'tags', 'meta_description', 'keywords', 'published'}
    upd = {k: v for k, v in body.items() if k in allowed}
    await db.posts.update_one({'id': post_id}, {'$set': upd})
    doc = await db.posts.find_one({'id': post_id})
    if not doc:
        raise HTTPException(404, 'Post não encontrado')
    return _clean(doc)


@api.delete('/admin/posts/{post_id}')
async def admin_delete_post(post_id: str, _: str = Depends(current_admin)):
    r = await db.posts.delete_one({'id': post_id})
    return {'deleted': r.deleted_count}


@api.get('/')
async def root():
    return {'message': 'LDM Móveis API', 'version': '1.0'}


app.include_router(api)
app.add_middleware(CORSMiddleware, allow_credentials=True, allow_origins=['*'], allow_methods=['*'], allow_headers=['*'])

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@app.on_event('startup')
async def startup():
    await db.products.create_index('slug', unique=True, sparse=True)
    await db.products.create_index('category')
    await db.leads.create_index([('created_at', -1)])
    logger.info('LDM Móveis API started')


@app.on_event('shutdown')
async def shutdown():
    client.close()
