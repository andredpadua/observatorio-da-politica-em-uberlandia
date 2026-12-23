/* Deputados e senadores da cidade: quem mora ou tem domicílio eleitoral aqui (com fonte), quem muda de casa e quem assume em 2027.
   Quem nasceu na cidade entra sozinho, pelos dados oficiais. Chave: casa-id do Observatório de Minas. */
const PARLAMENTARES = {
 mora: {
  "federais-220629": ["Foi candidata a prefeita de Uberlândia em 2024, o que exige domicílio eleitoral na cidade", "SBT News", "https://sbtnews.sbt.com.br/noticia/politica/eleicoes-2024-69-parlamentares-do-congresso-sao-candidatos-a-prefeituras"],
  "federais-107970": ["Era primeira-dama de Uberlândia quando se elegeu deputada", "Estado de Minas", "https://www.em.com.br/app/noticia/politica/2022/10/03/interna_politica,1402530/deputados-federais-de-uberlandia-triplicam-e-almg-tera-mais-um-deputado.shtml"],
  "federais-74581": ["Base política em Uberlândia, cidade de que foi prefeito", "Paranaíba Mais", "https://paranaibamais.com.br/politica/deputados-de-uberlandia-bancada-cai-de-8-para-6-veja-eleitos/"],
  "estaduais-28862": ["Era vereador de Uberlândia quando se elegeu deputado", "Estado de Minas", "https://www.em.com.br/app/noticia/politica/2022/10/03/interna_politica,1402530/deputados-federais-de-uberlandia-triplicam-e-almg-tera-mais-um-deputado.shtml"],
  "estaduais-7769": ["Foi candidato a prefeito de Uberlândia em 2024, o que exige domicílio eleitoral na cidade", "Itatiaia", "https://www.itatiaia.com.br/politica/eleicoes-2024/todos-os-candidatos-a-prefeito-e-vereador-de-uberlandia-mg-da-eleicao-2024/"],
  "estaduais-22514": ["Base política em Uberlândia", "Paranaíba Mais", "https://paranaibamais.com.br/politica/deputados-de-uberlandia-bancada-cai-de-8-para-6-veja-eleitos/"]
 },
 vai: {"federais-160758": "Eleito senador, assume em fevereiro de 2027", "estaduais-28869": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28860": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28862": "Eleito deputado federal, assume em fevereiro de 2027", "senadores-6337": "Governador eleito, deixa o Senado em janeiro de 2027"},
 novos: [
  {"nome": "Fabão", "cargo": "Deputado estadual", "partido": "PV", "votos": 0, "liga": "Vereador de Uberlândia", "fonte": "Paranaíba Mais", "url": "https://paranaibamais.com.br/politica/deputados-de-uberlandia-bancada-cai-de-8-para-6-veja-eleitos/", "quando": "1º de fevereiro de 2027"},
  {"nome": "Anderson Lima", "cargo": "Deputado estadual", "partido": "PL", "votos": 0, "liga": "Vereador de Uberlândia", "fonte": "Paranaíba Mais", "url": "https://paranaibamais.com.br/politica/deputados-de-uberlandia-bancada-cai-de-8-para-6-veja-eleitos/", "quando": "1º de fevereiro de 2027"}
 ]
};
