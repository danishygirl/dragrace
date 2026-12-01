# RuPaul’s Drag Race RPG — V2

Site estático, sem dependências. Envie os arquivos desta pasta (não a pasta externa) para a raiz do repositório GitHub. No Cloudflare Pages: branch main, framework None, build command vazio, output directory `.`. Não precisa de npm.

## Atualizar conteúdo

Edite somente `data.js`. Os exemplos comentados mostram todos os campos. Substitua `queens: []`, `episodes: []`, `winners: []` pelas listas preenchidas; separe objetos com vírgulas. Não duplique essas propriedades. Coloque as imagens em `assets/` e use caminhos como `assets/nome.webp`. `position` permite ajustar o enquadramento do retrato. O carrossel exibe mosaicos completos, sem cortar. Os resultados são ligados ao ID do episódio, não à posição da coluna. Use WIN, HIGH, SAFE, LOW, BOTTOM, ELIMIN. Cadastrar `whatsapp` com URL de convite ativa o link na home.

A capa e a logo iniciais foram recortadas do mockup fornecido. A capa contém o texto original incorporado. Para substituir por uma imagem limpa, altere `cover` e coloque `coverHasText: false`; título e sinopse passarão a ser texto HTML editável. Os retratos ilustrativos do mockup não foram cadastrados como queens reais. As listas começam vazias.

As páginas usam rotas hash: #home, #queens, #episodes, #track, #fame. Funcionam no Cloudflare sem regras de redirecionamento. As fichas fecham com X, Esc ou clique fora. O carrossel funciona com botões, pontos e setas do teclado.
