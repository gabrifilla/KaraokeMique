# Buscas econômicas — 01/01/2027

O YouTube dá 100 chamadas de `search.list` por dia ao projeto inteiro e 10.000 unidades para os demais endpoints ([calculadora oficial](https://developers.google.com/youtube/data/determine_quota_cost)). As duas formas abaixo usam só o segundo limite.

## Link colado

O campo de busca aceita um link do YouTube (`watch`, `youtu.be`, `shorts`, `live`, `embed`, `music.youtube.com`), sozinho ou no meio do texto compartilhado. O servidor extrai o ID e valida o vídeo com `videos.list` (1 unidade), com as mesmas regras de qualquer música: incorporação liberada, disponível no Brasil, até 15 minutos, sem live. Link de canal ou playlist recebe uma mensagem explicando como copiar o link do vídeo.

## Catálogo do KaraFun

- O servidor guarda ID e título dos vídeos do canal [@karafun](https://www.youtube.com/@karafun) na tabela `catalog_videos`, lendo a lista de envios com `playlistItems.list`. São 50 vídeos por unidade: cerca de 215 unidades para os 10,6 mil vídeos públicos.
- A lista é refeita uma vez por dia. A data fica no banco, então reiniciar não baixa tudo de novo. Se falhar, tenta outra vez em uma hora e continua usando o que já tem. Vídeos que saíram do canal saem do catálogo, e nada fica mais de 30 dias sem atualização, como pedem as [políticas do YouTube](https://developers.google.com/youtube/terms/developer-policies).
- Um vídeo aparece quando o título tem todas as palavras digitadas, sem contar acentos, apóstrofos e palavras como "de" e "the". Os 12 da página são conferidos com `videos.list` (1 unidade) antes de aparecer.
- Sem nenhum resultado no catálogo, a busca vai direto ao YouTube. Com resultado, só vai se a pessoa tocar em **Procurar no YouTube inteiro**. Erro de digitação não acha nada no catálogo e, portanto, gasta uma busca.
- As sugestões por tema continuam vindo do YouTube: até 16 buscas por dia, mais as repetidas depois de reiniciar.

Quando as 100 buscas acabam, a mensagem diz isso e sugere colar o link. Não roda no modo demonstração.
