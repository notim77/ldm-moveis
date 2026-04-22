"""Importa produtos do sitemap do site base para o MongoDB LDM."""
import os, json, re, asyncio, uuid
from datetime import datetime, timezone
from pathlib import Path
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

ROOT = Path(__file__).parent
load_dotenv(ROOT / '.env')
client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]


def categorize(slug: str) -> tuple[str, str | None]:
    s = slug.lower()
    # cozinhas moduladas
    if 'cozinha' in s or 'paneleiro' in s or 'aereo' in s or 'balcao' in s:
        return 'cozinhas', None
    # quartos / roupeiros / sapateiras / comodas / camas
    if any(k in s for k in ['roupeiro', 'guarda-roupa', 'sapateira', 'comoda', 'cama-', 'cabeceira', 'colchao', 'criado']):
        return 'quartos', None
    # mesas de jantar
    if 'mesa-de-jantar' in s or 'mesa-jantar' in s or 'mesa-jade' in s or 'mesa-athenas' in s or 'mesa-redonda' in s:
        return 'mesas', None
    # cadeiras escritório tela
    if 'cadeira' in s and ('tela' in s or 'telada' in s or 'mesh' in s):
        return 'cadeiras-tela', None
    # cadeiras corporativas / presidente / diretor / escritório
    if 'cadeira' in s and any(k in s for k in ['presidente', 'diretor', 'interlocutor', 'escritorio', 'executiv', 'gerente', 'giratoria', 'secretaria', 'kobe', 'opus', 'brizza', 'florenca', 'adrix']):
        return 'cadeiras-corporativas', None
    # cadeiras residenciais / jantar / design
    if 'cadeira' in s:
        return 'cadeiras-residenciais', None
    # móveis escritório: mesas, armários, arquivos, gaveteiros
    if any(k in s for k in ['mesa-de-escritorio', 'mesa-escritorio', 'mesa-diretiva', 'armario', 'arquivo', 'gaveteiro', 'estacao-trabalho', 'biancato', 'bancada', 'wordstar', 'malaga', 'plataforma']):
        return 'escritorio', None
    # estante/rack/aparador residencial
    if any(k in s for k in ['rack', 'estante', 'aparador', 'painel', 'sofa', 'puff', 'poltrona', 'buffet', 'cristaleira']):
        return 'residencial', None
    return 'outros', None


def prettify_name(slug: str) -> str:
    name = slug.replace('-', ' ')
    # Known acronyms/models to keep uppercase
    upper_tokens = {'pp', 'pvc', 'led', 'pt', 'ptas', 'bsb', 'gyn', 'mm', 'm', 'kg', 'or', 'mdf', 'bp', 'ar', 'tv', 'w16', 'six'}
    words = name.split()
    out = []
    for w in words:
        if w in upper_tokens:
            out.append(w.upper())
        elif re.match(r'^\d', w):
            out.append(w)
        else:
            out.append(w.capitalize())
    return ' '.join(out)


async def main():
    with open('/tmp/products_raw.json') as f:
        raw = json.load(f)
    print(f'Importing {len(raw)} products...')

    # wipe and re-seed
    await db.products.delete_many({})
    await db.products.create_index('slug', unique=True, sparse=True)
    await db.products.create_index('category')

    docs = []
    by_cat = {}
    for p in raw:
        cat, sub = categorize(p['slug'])
        name = prettify_name(p['slug'])
        doc = {
            'id': str(uuid.uuid4()),
            'slug': p['slug'],
            'name': name[:200],
            'description': f"{name}. Produto disponível no catálogo LDM Móveis. Solicite orçamento via WhatsApp.",
            'image': p['image'],
            'category': cat,
            'subcategory': sub,
            'sku': None,
            'stock': 0,
            'featured': False,
            'active': True,
            'created_at': datetime.now(timezone.utc),
        }
        docs.append(doc)
        by_cat[cat] = by_cat.get(cat, 0) + 1

    # Mark first ~20 products across key categories as featured
    feat_cats = ['cadeiras-corporativas', 'cozinhas', 'escritorio', 'cadeiras-tela', 'residencial']
    featured_count = {c: 0 for c in feat_cats}
    for d in docs:
        if d['category'] in feat_cats and featured_count[d['category']] < 4:
            d['featured'] = True
            featured_count[d['category']] += 1

    # insert in chunks
    for i in range(0, len(docs), 500):
        await db.products.insert_many(docs[i:i+500])
    print('Done!')
    print('By category:', by_cat)
    total = await db.products.count_documents({})
    featured = await db.products.count_documents({'featured': True})
    print(f'Total: {total}, Featured: {featured}')


if __name__ == '__main__':
    asyncio.run(main())
