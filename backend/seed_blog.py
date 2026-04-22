import os, asyncio, uuid
from datetime import datetime, timezone, timedelta
from pathlib import Path
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(Path(__file__).parent / '.env')
client = AsyncIOMotorClient(os.environ['MONGO_URL']); db = client[os.environ['DB_NAME']]

POSTS = [
  {
    'slug': 'como-montar-home-office-produtivo',
    'title': 'Como montar um home office produtivo em qualquer espaço',
    'excerpt': 'Do cantinho na sala ao quarto dedicado: princípios essenciais para criar um ambiente de trabalho que estimule foco e bem-estar.',
    'cover': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
    'category': 'escritorio',
    'tags': ['home-office','produtividade','mobiliario'],
    'content': '''Trabalhar em casa exige mais do que um notebook e uma cadeira. O ambiente influencia diretamente a concentração, postura e bem-estar. Comece escolhendo um local com **boa iluminação natural** e o mínimo de interrupções.\n\n## 1. Delimite o espaço\nMesmo em um cômodo compartilhado, use um tapete, estante ou biombo para criar uma separação visual. Isso sinaliza ao cérebro que aquele é um local de trabalho.\n\n## 2. Invista em mobiliário adequado\nUma mesa com altura entre 72 e 75 cm e uma cadeira com regulagem de altura e apoio lombar são itens inegociáveis. Evite usar a mesa de jantar por longos períodos.\n\n## 3. Organize a fiação\nCabos soltos causam desordem visual. Utilize passa-cabos, organizadores adesivos e réguas de tomada fixas para manter tudo limpo.\n\n## 4. Personalize com equilíbrio\nPlantas, quadros e objetos afetivos deixam o espaço agradável, mas excesso distrai. Mantenha a mesa com o essencial.\n\n## 5. Tenha um ritual\nAcenda uma luminária específica ao começar o dia, e desligue-a ao terminar. Rituais simples ajudam o cérebro a entrar e sair do "modo trabalho".''',
  },
  {
    'slug': 'ergonomia-no-trabalho-postura-correta',
    'title': 'Ergonomia no trabalho: 7 ajustes que salvam sua coluna',
    'excerpt': 'Pequenos ajustes na cadeira, monitor e teclado previnem dores, melhoram o foco e aumentam a produtividade no dia a dia.',
    'cover': 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200',
    'category': 'ergonomia',
    'tags': ['ergonomia','saude','postura'],
    'content': '''Dor nas costas, pescoço travado e punhos doloridos não são normais — são sinais de que algo está errado na ergonomia do seu posto de trabalho.\n\n## 1. Altura da cadeira\nAjuste para que os pés fiquem apoiados no chão e os joelhos formem 90º.\n\n## 2. Profundidade do assento\nDeve sobrar dois dedos entre a dobra do joelho e o assento.\n\n## 3. Apoio lombar\nA curvatura da cadeira precisa encaixar na curvatura natural da coluna.\n\n## 4. Monitor na linha dos olhos\nO topo da tela deve ficar na altura dos olhos, a cerca de 50-70 cm de distância.\n\n## 5. Braços em 90º\nTeclado e mouse próximos ao corpo, com cotovelos dobrados a 90º e punhos retos.\n\n## 6. Pausas a cada 50 minutos\nLevante, beba água e alongue por 2-3 minutos. Previne cansaço visual e muscular.\n\n## 7. Iluminação adequada\nEvite reflexos na tela e prefira luz indireta para reduzir a fadiga ocular.''',
  },
  {
    'slug': 'decoracao-sala-estar-aconchegante',
    'title': 'Sala de estar aconchegante: 5 princípios de decoração que funcionam',
    'excerpt': 'Transforme sua sala em um refúgio confortável usando cores, iluminação e mobiliário de forma estratégica.',
    'cover': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
    'category': 'decoracao',
    'tags': ['sala','decoracao','casa'],
    'content': '''A sala é o coração do lar. Criar um ambiente aconchegante não depende de orçamentos altos, mas de escolhas inteligentes.\n\n## 1. Camadas de iluminação\nCombine três tipos de luz: geral (plafon ou lustre), de tarefa (luminárias) e de destaque (abajures, fitas LED). Dimmers são aliados poderosos.\n\n## 2. Paleta de cores coesa\nEscolha 2-3 cores principais e siga a regra 60-30-10: 60% cor dominante, 30% secundária, 10% de destaque. Neutros como off-white e bege geram amplitude.\n\n## 3. Texturas variadas\nMisture tecidos como linho, algodão e veludo. Tapetes, almofadas e mantas adicionam camadas visuais e táteis.\n\n## 4. Mobiliário proporcional\nMeça o ambiente antes de comprar. Um sofá gigante em sala pequena sufoca; móveis subdimensionados soam deslocados.\n\n## 5. Toque pessoal\nLivros, plantas e memórias de viagens tornam o ambiente único. Fuja da estética estéril de showroom.''',
  },
  {
    'slug': 'cadeira-de-escritorio-como-escolher',
    'title': 'Como escolher a cadeira de escritório ideal para o seu perfil',
    'excerpt': 'Presidente, executiva, operacional ou gamer? Entenda as diferenças e descubra qual cadeira atende melhor suas necessidades.',
    'cover': 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=1200',
    'category': 'ergonomia',
    'tags': ['cadeira','escritorio','ergonomia'],
    'content': '''Escolher uma cadeira de escritório é um investimento em saúde. Se você passa mais de 4 horas sentado por dia, a escolha correta faz toda diferença.\n\n## Tipos principais\n**Presidente:** encosto alto, almofadamento generoso e acabamento refinado. Ideal para cargos executivos e reuniões longas.\n\n**Diretor / Executiva:** encosto médio, ergonomia completa e design sóbrio. Equilíbrio entre estética e funcionalidade.\n\n**Operacional / Secretária:** compacta, giratória e com regulagens básicas. Perfeita para tarefas de curta duração.\n\n**Tela (mesh):** respirável, leve e com boa distribuição de peso. Recomendada para climas quentes.\n\n## Checklist de compra\n- Regulagem de altura a gás;\n- Apoio lombar ajustável;\n- Braços 2D ou 3D;\n- Base em nylon reforçado ou alumínio;\n- Rodízios adequados ao piso;\n- Sistema relax com trava.\n\nExperimente antes de comprar sempre que possível. Sua coluna agradece.''',
  },
  {
    'slug': 'relacionamentos-profissionais-saudaveis',
    'title': 'Relacionamentos profissionais saudáveis: 6 atitudes que fazem diferença',
    'excerpt': 'Networking não é troca de cartões: é a construção consistente de confiança, entrega e respeito mútuo.',
    'cover': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200',
    'category': 'relacionamentos',
    'tags': ['carreira','networking','trabalho'],
    'content': '''Ambientes colaborativos produzem mais, retêm talentos e geram inovação. Mas isso depende de como cada pessoa constrói suas relações.\n\n## 1. Escute de verdade\nAntes de responder, entenda. Ouvir ativamente demonstra respeito e melhora a qualidade das decisões em equipe.\n\n## 2. Seja claro nas comunicações\nEvite ambiguidades. Mensagens diretas e bem estruturadas economizam tempo e evitam retrabalho.\n\n## 3. Cumpra o combinado\nSe não pode, avise antes. Previsibilidade constrói confiança; surpresas negativas destroem.\n\n## 4. Reconheça contribuições\nElogios públicos e feedbacks específicos energizam qualquer equipe. Seja generoso com mérito alheio.\n\n## 5. Dê feedback com cuidado\nCritique o comportamento, não a pessoa. Dê contexto, impacto e caminhos de melhoria.\n\n## 6. Cuide do pós-reunião\nEnviar uma ata rápida, um follow-up ou um "obrigado" coloca você na curva dos profissionais memoráveis.''',
  },
  {
    'slug': 'cozinha-planejada-vale-a-pena',
    'title': 'Cozinha planejada vale a pena? Prós, contras e quando escolher moduladas',
    'excerpt': 'Entenda as diferenças entre cozinha planejada, modulada e sob medida — e qual combina com o seu momento.',
    'cover': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200',
    'category': 'decoracao',
    'tags': ['cozinha','moveis','casa'],
    'content': '''Repensar a cozinha é um dos projetos que mais transformam uma casa. Mas entre planejadas, moduladas e sob medida, qual faz sentido?\n\n## Planejada sob medida\nProjetada ponto a ponto para o seu espaço. **Vantagens:** aproveita cada centímetro, acabamentos premium. **Desvantagens:** prazo longo (45-90 dias) e investimento maior.\n\n## Modulada\nMóveis em medidas padronizadas que se encaixam como peças. **Vantagens:** entrega rápida, flexibilidade para futuras mudanças, preço competitivo. **Desvantagens:** menos aproveitamento em espaços irregulares.\n\n## Pronta (avulsa)\nPeças individuais compradas em loja. **Vantagens:** menor preço, disponibilidade imediata. **Desvantagens:** estética menos integrada.\n\n## Quando escolher cada uma?\n- **Primeira casa / orçamento enxuto:** modulada é imbatível.\n- **Reforma definitiva / espaço irregular:** planejada sob medida.\n- **Complemento ou alugado:** peças avulsas de qualidade.\n\nQualquer que seja a opção, priorize ferragens de boa procedência — elas determinam a durabilidade.''',
  },
  {
    'slug': 'pausas-ativas-no-trabalho',
    'title': 'Pausas ativas no trabalho: o hábito simples que aumenta sua produtividade',
    'excerpt': 'Pequenas pausas estruturadas ao longo do dia reduzem fadiga, previnem lesões e melhoram o desempenho cognitivo.',
    'cover': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200',
    'category': 'ergonomia',
    'tags': ['saude','produtividade','trabalho'],
    'content': '''Ficar horas seguidas diante da tela não é sinal de dedicação: é receita para queda de performance e problemas de saúde. As pausas ativas são a solução.\n\n## O que são pausas ativas?\nInterrupções curtas (1 a 3 minutos) a cada 50-60 minutos, com movimentação leve — alongamentos, caminhadas curtas, respiração consciente.\n\n## Benefícios comprovados\n- Reduz tensão muscular em pescoço, ombros e lombar;\n- Melhora circulação e foco;\n- Diminui fadiga ocular;\n- Aumenta criatividade em tarefas complexas.\n\n## Exemplos práticos\n**Pescoço:** gire a cabeça lentamente em movimentos circulares (5 para cada lado).\n**Ombros:** eleve-os em direção às orelhas, segure 3 segundos e solte. Repita 5 vezes.\n**Punhos:** estenda o braço, puxe os dedos para baixo e depois para cima.\n**Olhos:** olhe por 20 segundos para algo a 6 metros a cada 20 minutos (regra 20-20-20).\n\n## Como criar o hábito\nUse um timer discreto ou aplicativos que lembram as pausas. Depois de 2-3 semanas, o corpo adota o ritmo naturalmente.''',
  },
  {
    'slug': 'iluminacao-ambientes-dicas',
    'title': 'Iluminação de ambientes: dicas para cada cômodo da casa',
    'excerpt': 'A luz certa transforma qualquer espaço. Aprenda a escolher temperatura, intensidade e tipos de luminárias por ambiente.',
    'cover': 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200',
    'category': 'decoracao',
    'tags': ['iluminacao','casa','decoracao'],
    'content': '''Iluminação é uma das ferramentas mais poderosas — e subestimadas — da decoração. Ela define humor, funcionalidade e até a percepção do tamanho dos ambientes.\n\n## Temperatura de cor\n**Quente (2700-3000K):** aconchegante, ideal para salas e quartos.\n**Neutra (3500-4000K):** equilibrada, ótima para cozinhas e banheiros.\n**Fria (5000K+):** estimulante, indicada para escritórios e áreas de serviço.\n\n## Por ambiente\n**Sala:** lustre central com dimmer + abajures laterais + spots direcionáveis em quadros.\n\n**Cozinha:** luz geral neutra + iluminação focal sobre a bancada (fitas LED sob armários são ótimas).\n\n**Quarto:** luz geral quente e suave + arandelas ou pendentes laterais na cabeceira, preferencialmente com interruptor independente.\n\n**Banheiro:** luz neutra no espelho sem criar sombras no rosto + luz geral quente para banho relaxante.\n\n**Home office:** luz geral neutra + luminária de mesa ajustável sobre o plano de trabalho.\n\n## Dica final\nSempre combine camadas. Nunca dependa apenas da luz central do teto — ela achata o ambiente.''',
  },
]

async def main():
    await db.posts.delete_many({})
    await db.posts.create_index('slug', unique=True)
    base = datetime.now(timezone.utc)
    docs = []
    for i, p in enumerate(POSTS):
        docs.append({
            'id': str(uuid.uuid4()),
            **p,
            'author': 'Equipe LDM',
            'published': True,
            'created_at': base - timedelta(days=i*3),
        })
    await db.posts.insert_many(docs)
    print(f'Seeded {len(docs)} posts')

if __name__ == '__main__':
    asyncio.run(main())
