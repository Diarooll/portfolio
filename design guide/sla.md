# Portfólio: regras de design

Atualizado em 20/12/2026 com o que foi decidido na conversa. Este guide é um ponto de partida: a direção criativa pode mudar com o tempo, mas qualquer mudança precisa ser combinada antes.

Referências de clima: paco.me, emilkowal.ski, shud.in, leerob.com. Servem de referência de contenção e ritmo, sem copiar layout, texto ou código.

## Idioma e stack
- O site é todo em inglês.
- HTML, CSS e JS puros, sem framework. As animações são feitas em canvas 2D e SVG.
- Hospedagem na Vercel, neste mesmo repositório.

## Espaço
- A unidade é a linha de texto: 28px.
- Valores de espaço: 4, 8, 16, 28, 64, 120.
- 64 entre seções, 28 entre parágrafos e itens, 16 entre o título da seção e o conteúdo.
- Margem lateral de 24px no celular.
- Cantos: 12px em prints, blocos e logos (skill design-produto). A pílula do menu usa 999px.

## Tipografia
- Uma família só: Geist, com os pesos 400 e 600.
- O texto corrido tem 16px com linha de 28px.
- Grandes só na abertura ("Diego Olalla" e "Software engineer") e no título da página de projeto.

## Cor
- Base neutra. Claro: fundo #FFFFFF, texto #1D1D1D, secundário #666666. Escuro: fundo #161616, texto #E8E8E8, secundário #9E9E9E.
- Uma cor de destaque só: laranja queimado #D9480F (claro) e #FF8A4C (escuro), em links no hover, em "Claude Code" na apresentação, no projeto aberto e no estado do projeto.
- O tema começa igual ao do sistema e tem um botão para trocar; a troca se espalha em círculo a partir do botão.

## Movimento (20/12/2026: a bolinha e a tinta saíram; o site é simples, com bastante animação de interface)
- O nome entra letra por letra, com blur e uma leve rotação.
- O resto sobe em cascata ao aparecer na tela, uma vez só.
- Links: o sublinhado engrossa na cor de destaque; "View project" e "Next project" têm a seta que anda.
- Projetos: no hover, o nome desliza e ganha a cor; ao abrir, o texto entra em cascata e os prints do dock deslizam um por um.
- Ferramentas: no hover, o quadrado sobe, gira um pouco e fica laranja com o logo branco.
- Entre a home e as páginas de projeto, a página troca com fade e blur.
- Com movimento reduzido no sistema, tudo aparece pronto.

## Home (sem header tradicional e sem hero à esquerda)
- Página larga (1040px). O bloco do nome fica centralizado; o resto ocupa a largura, com o texto corrido limitado a uma medida confortável.
- Nome "Diego Olalla", abaixo "Rio de Janeiro".
- Texto: "I study Software Engineering and build applications with AI tools like Claude Code."
- Detalhe pessoal: "Having fun with technology."
- **Projetos:** uma linha para cada um, com nome e ano.
  - Ao clicar, a linha se abre com transição num bloco: nome e resumo à esquerda, dock vertical de prints à direita e o link "View project".
  - O dock funciona como o do macOS: o print sob o mouse cresce e os vizinhos diminuem, com uma legenda de uma linha sobre a tela em destaque.
  - No celular, o dock vira uma fileira horizontal que se arrasta.
  - "View project" abre a página do projeto.
- **Ferramentas:** FastAPI, SQLAlchemy, Pydantic, Postgres, Docker, Git, GitHub, CI/CD, RESTful APIs e Claude Code, em quadrados com logo. Entram só ferramentas já usadas em projeto; não adicione outras sem perguntar.
- **Contato:** GitHub (github.com/Diarooll), LinkedIn (linkedin.com/in/diego-olalla), e-mail e CV.
- Não apresente o Diego como especialista numa linguagem e não liste linguagens.

## Página de projeto
- Link com o nome do Diego para voltar, título grande, ano e estado atual.
- Prints reais (em assets/prints/), depois: problem, how it works e, no ALERA, my part.
- Texto corrido e curto. No fim, link para o próximo projeto.

### Gerenciador de caixa (2026, em uso)
- O logo do Sito's Estacionamentos pode aparecer.
- **Problema:** os funcionários mandavam o fechamento por mensagem, com a foto do recibo.
- **Como funciona:** o funcionário entra com PIN, informa os valores do turno e anexa a foto. O gerente vê o resumo do dia e do mês, recebe alerta quando o caixa não fecha e exporta em planilha ou PDF.
- Tem usuários reais, resolveu um problema real e recebe manutenção constante.
- Não explique no site as decisões técnicas (PIN, site instalável).

### ALERA (2026, projeto em grupo na FIAP, finalizado e parado)
- **Problema:** chuva forte em Juiz de Fora, com bueiro entupido, tubulação antiga e encosta instável.
- **Como funciona:** avisa o morador sobre o risco na rua dele. Cadastro, login, app do morador e painel de admin funcionam. O envio pelo WhatsApp e os gadgets ficaram planejados e não aparecem como prontos.
- **Minha parte:** o Diego foi responsável pelo back-end, também trabalhou no front-end e cuidou da verificação do sistema.

## Currículo
- PDF em inglês, atualizado com as ferramentas e o que o Diego já fez, incluindo o Gerenciador de caixa com usuários reais e manutenção constante.

## Verdade
- Não invente métrica, cliente, experiência nem depoimento. Pergunte o que faltar.
- Só descreva como pronto o que já funciona.

## Movimento e acessibilidade
- A animação não pode atrapalhar a leitura nem a seleção de texto.
- O botão de tema e os projetos funcionam pelo teclado e têm rótulo para leitor de tela.
- O site precisa rodar liso no celular.

## Não use
- Header tradicional com hero à esquerda.
- Cards com sombra ou gradiente, pílulas de tecnologia, skills com barra ou nota.
- Diagrama de caixinhas como enfeite, ícone ao lado de cada título.
- Segunda fonte ou tamanho novo sem perguntar.
