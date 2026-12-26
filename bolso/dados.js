/* No seu bolso, Uberlândia. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, água, combustível e comida na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 5,70", "detalhe": "A Prefeitura decidiu não reajustar a tarifa em 2026.", "fonte": "Diário de Uberlândia", "url": "https://diariodeuberlandia.com.br/noticia/41024/sem-aumento-tarifa-do-transporte-publico-e-mantida-em-r-570-uberlandia", "periodo": "2026"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "5%", "detalhe": "Foi a regra de 2026, para quem pagou até 27 de fevereiro. Sem desconto, o prazo foi 31 de março ou até 6 parcelas.", "fonte": "Prefeitura de Uberlândia", "url": "https://www.uberlandia.mg.gov.br/2026/01/23/guias-do-iptu-2026-ja-foram-disponibilizadas-de-forma-online-pela-prefeitura/", "periodo": "IPTU 2026"},
  {"rotulo": "Desconto no aumento do IPTU", "valor": "40%", "detalhe": "Vale sobre a alta causada pela nova planta de valores dos imóveis. Em 2026, o desconto foi de 60%; em 2028, será de 20%, e em 2029 acaba.", "fonte": "Revista Soberana", "url": "https://revistasoberana.com.br/2026/01/06/uberlandia-sanciona-lei-que-define-novos-percentuais-de-desconto-no-iptu-a-partir-de-2026/", "periodo": "IPTU 2027"},
  {"rotulo": "Isenção do IPTU", "valor": "até R$ 180 mil", "detalhe": "Valor venal máximo para o dono de um único imóvel residencial não pagar. Em 2026, 56.498 imóveis ficaram isentos.", "fonte": "Prefeitura de Uberlândia", "url": "https://www.uberlandia.mg.gov.br/2026/01/23/guias-do-iptu-2026-ja-foram-disponibilizadas-de-forma-online-pela-prefeitura/", "periodo": "IPTU 2026"},
  {"rotulo": "Conta mínima de água", "valor": "R$ 30,89", "detalhe": "Tarifa mínima residencial do Dmae para casas; em prédios, R$ 20,60 por unidade. O próximo reajuste está em audiência pública.", "fonte": "Paranaíba Mais", "url": "https://paranaibamais.com.br/economia/agua-mais-cara-em-uberlandia-reajuste-de-592-na-conta-de-agua-a-partir-de-dezembro/", "periodo": "Desde 21/12/2025"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,50", "detalhe": "Preço médio em 21 postos, de R$ 5,97 a R$ 6,59. O etanol sai em média por R$ 4,40.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/uberlandia", "periodo": "15/12/2026"},
  {"rotulo": "Cesta básica", "valor": "R$ 839,73", "detalhe": "Subiu 9,3% em um mês. A inflação da cidade soma 3,83% de janeiro a novembro.", "fonte": "Cepes/UFU, via Revista Soberana", "url": "https://revistasoberana.com.br/2026/12/18/inflacao-em-uberlandia-sobe-066-em-novembro-e-cesta-basica-chega-a-r-83973/", "periodo": "Novembro de 2026"}
 ],
 "agenda": [
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-05", "rotulo": "5 jan 2027", "evento": "Audiência pública on-line sobre o reajuste da água e do esgoto do Dmae, das 10h às 11h.", "fonte": "Aresan", "url": "https://www.uberlandia.mg.gov.br/prefeitura/secretarias/aresan/audiencias-e-consultas-publicas/audiencias-publicas-em-andamento/"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Preços", "titulo": "Cesta básica sobe 9,3% e chega a R$ 839,73", "resumo": "A inflação de novembro na cidade foi de 0,66%, segundo o Cepes, da UFU.", "angulo": "A comida subiu muito mais que a média dos preços, e pesa mais em quem ganha menos.", "fonte": "Revista Soberana", "url": "https://revistasoberana.com.br/2026/12/18/inflacao-em-uberlandia-sobe-066-em-novembro-e-cesta-basica-chega-a-r-83973/", "data": "2026-12-18"}
 ]
};
