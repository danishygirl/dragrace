# Drag Race RPG — V3
Site estático. Envie o conteúdo deste ZIP para a raiz do repositório GitHub. No Cloudflare Pages: branch main, framework None, build vazio, output `.`. Não há dependências.

## Editar
- `data.js`: temporada, título, sinopse, rodapé, link do WhatsApp, capa, elenco, episódios, mosaicos e vencedoras. Os exemplos comentados mostram os campos. Para cadastrar, substitua os arrays vazios pelos dados seguindo esses exemplos.
- Capa: coloque uma fotografia limpa em `assets/` e informe `cover: 'assets/capa.webp'`. Enquanto vazia, usa o gradiente de referência. Todo texto da capa é HTML, não parte da imagem.
- `assets/logo-original.webp`: logo enviada, preservada. `assets/logo.webp`: mesma máscara em rosa, resolução nativa.
- `style.css`: estilos e paleta. `app.js`: navegação e interações. `index.html`: entrada.
- Não há personagens ou resultados fictícios cadastrados. Para testar fichas e carrosséis, preencha os exemplos em data.js. O site é público e não possui painel administrativo.

## V4 — prévia das galerias
As três imagens enviadas estão em assets/queen-demo-1.webp até queen-demo-3.webp. Os nomes, temporadas do Hall of Fame e fichas são exemplos editáveis em data.js, não resultados oficiais.

## V5 — Painel de moderação
1. Envie todos os arquivos ao GitHub, incluindo a pasta functions.
2. Cloudflare Dashboard: crie um namespace Workers KV (ex.: drag-race-fichas).
3. No projeto Pages, Settings > Bindings, adicione KV namespace com nome DRAG_DATA e selecione o namespace criado.
4. Em Settings > Variables and Secrets, adicione MOD_PASSWORD como segredo, com uma senha longa e exclusiva. Configure no ambiente Production (e Preview se necessário).
5. Faça um novo deploy após configurar os bindings. Abra /moderador.html no domínio do site.
6. Selecione a galeria, edite ou crie fichas, clique Aplicar ficha e depois Publicar alterações com a senha. O conteúdo fica no KV, não no GitHub. As imagens enviadas são redimensionadas para até 1400 px e armazenadas junto às fichas. Faça backups regularmente. O KV pode levar cerca de um minuto para propagar mudanças.
A página do painel não é secreta; a API de escrita exige senha. Os dados publicados são públicos. Para restringir também o acesso visual ao painel, configure Cloudflare Access. Não use dados pessoais privados. Edições simultâneas não são mescladas: use um moderador por vez. Não remova o namespace KV em futuros deploys. O painel não modifica episódios nem os resultados existentes das fichas.

## V6 — Episodes
A página Episodes agora abre uma página individual por episódio (`#episode/ID`), não um pop-up. Em `data.js`, edite a lista `episodes`. O episódio `demo-episode` é apenas uma demonstração e usa retratos provisórios no lugar de mosaicos. Substitua-o pelos episódios reais. Campos: `id`, `number`, `title`, `date`, `image`, `synopsis`, `miniChallenge`, `challenge`, `runway`, `guests` (lista de `{name,role,image}`), `winner`, `eliminated`, `lipsync` (`{song,artist,queens:[],saved,eliminated,description,url,image}`), `looks` (lista de `{queenId,name,image,description}`). `name` é opcional se `queenId` corresponder ao cadastro. Imagens em `assets/` ou URL HTTPS. O painel de moderação de fichas da V5 continua intacto; ainda não edita episódios.

## V7 — Runway e Lip Sync
- `episodes[].looks`: mosaicos da runway; `episodes[].lipsync.looks`: mosaicos do lip sync, ambos com `queenId` (ou `name`), `image` e `description`.
- `episodes[].miniWinner` e `episodes[].maxiWinner`: vencedoras dos desafios. `winner` continua como fallback para maxi.
- As capas de episódios e da home recebem camada de gradiente em CSS, sem modificar os arquivos originais. Os mosaicos permanecem sem filtro para preservar os looks.
- Clique em Ampliar para ver a imagem inteira e a descrição abaixo; feche com X ou Esc. As duas galerias são independentes.
- A configuração Pages e o painel de fichas continuam iguais à V6. Não use `npx wrangler deploy` (Workers).

## V8
Grade simétrica em duas colunas, runway principal e lip sync compacto. Pop-ups e dados preservados.

## V9 — Moderação completa
O rodapé foi centralizado. O painel moderador.html agora tem três abas: Fichas, Episodes e Track Record. Para fichas, clique em Aplicar ficha antes de publicar. Nos episódios e na tabela, as alterações entram automaticamente no rascunho. Clique em Publicar alterações com a senha para salvar tudo no KV. Exporte um backup antes de alterações grandes. O mesmo namespace DRAG_DATA e a mesma chave fichas-v1 são mantidos; registros antigos sem episódios usam os episódios de data.js até a primeira publicação. O limite de envio do painel é 24 MB por publicação; prefira URLs HTTPS para mosaicos grandes. Não há sincronização automática entre resultado do episódio e Track Record; preencha ambos.

### Atualização de desempenho
A home é renderizada sem aguardar o KV; as demais seções aguardam os dados compartilhados antes de exibi-los. Imagens usam decodificação assíncrona, carregamento sob demanda e prioridade nas prévias abertas; o próximo mosaico é antecipado quando possível. Uploads continuam em WebP com as mesmas dimensões e qualidade, usando codificação assíncrona. URLs externas não são regravadas. Nenhuma alteração no KV ou nos backups é necessária.

### Home no painel
Na aba Home, configure a imagem, enquadramento, gradiente, título, sinopse, temporada e link do grupo. Use a senha existente e clique em Publicar Home. A Home usa a chave independente home-v1 no mesmo namespace DRAG_DATA, sem sobrescrever fichas-v1. Nenhuma nova associação ou segredo é necessário. A página inicial continua abrindo sem aguardar a leitura das fichas; suas configurações são carregadas separadamente. Backups novos incluem home; backups antigos não substituem a Home. Após importar um backup com home, publique a Home separadamente.

## Track Record — Badges automáticos
O site e o painel usam `track-utils.js` para calcular badges a partir de `queens[].results[episodeId]`, sem gravar totais manualmente. WIN +2; HIGH +1; SAFE/LOW 0; BOTTOM -1; BTTM WIN 0 (venceu o lip sync, salvou-se da penalidade apenas neste episódio); BTTM LOSS -1 (perdeu o lip sync mas continua na competição); ELIMIN -1 (foi eliminada do programa). ELIMIN identifica exclusivamente a saída da competição, não qualquer derrota no lip sync. O painel inclui BTTM WIN e BTTM LOSS e atualiza totais e ordem automaticamente. Resultados antigos salvos como BOTTOM WIN continuam funcionando e são exibidos como BTTM WIN, sem exigir migração dos dados.
A tabela pública é ordenada por total de badges (decrescente), desempate por WINs, HIGHs, menos penalidades, queens ainda em competição e, por último, nome. Fotos usam o campo `image` existente no cadastro; ausência de foto exibe um símbolo. Badges não precisam de campos novos no KV. Atualize todos os arquivos do ZIP no site, inclusive `track-utils.js`.
