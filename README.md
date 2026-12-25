# Observatório da Política em Uberlândia

Página pública e diária sobre a política de Uberlândia (MG): Câmara, Prefeitura, compras e dinheiro público, demandas dos bairros e agenda. Por @andredpadua.

Endereço: https://andredpadua.github.io/observatorio-da-politica-em-uberlandia/

Irmão do [Observatório da Política Mineira](https://andredpadua.github.io/observatorio-de-minas-gerais/).

A aba Vereadores lê o arquivo `vereadores.js`, com nomes, partidos e cargos do site da Câmara.

## Páginas das notícias

Cada notícia tem uma página em `noticias/`, com endereço, título e imagem de prévia próprios. Quem cria é o programa `noticias/gerar.py`, que o GitHub Actions roda sozinho a cada mudança no `index.html`. Não é preciso editar essa pasta à mão. Uma notícia que sai do site continua no ar na página dela; se for apagada de uma edição que ainda está no site, a página também sai do ar.
