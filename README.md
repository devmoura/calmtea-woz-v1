# CalmTEA-WoZ-v1.1 — publicação simplificada

Versão independente, derivada do protótipo original e da v1 experimental. Mantém as 37 telas originais, o convite T19 e os dois cenários experimentais do TCC. Não modifica a publicação ou o repositório original.

## Publicação direta

1. Extraia este ZIP e envie o conteúdo da pasta ao repositório `devmoura/calmtea-woz-v1` (não ao repositório original).
2. Importe esse repositório em um projeto separado na Vercel. Framework Vite; diretório raiz `./`; build `npm run build`; saída `dist`; Node.js 22.x atualizado.
3. Clique em Deploy. A URL e a chave pública do Supabase original já estão incluídas no cliente. Não há necessidade de criar outro projeto Supabase, definir variáveis de ambiente, criar usuários ou executar SQL, desde que o serviço existente continue operacional e aceite canais públicos.
4. Abra `/operador`, clique em Criar sessão e envie o link ao segundo dispositivo. Consulte `MANUAL_WOZ.md`.

## Ensaio local

Com Node.js 22 LTS atualizado e npm: `npm install`, `npm run build`, `npm run dev`. Abra o endereço indicado pelo terminal (normalmente porta 8443), com `/?ensaio=local`. O modo local não utiliza Realtime. Use `npm run check:types` como verificação adicional.

**Atenção:** esta versão usa Broadcast público, sem login. O identificador aleatório reduz colisões, mas não autentica os navegadores. Utilize apenas dados fictícios durante a validação técnica. Não envie dados pessoais ou de saúde; não utilize o canal público com participantes reais sem avaliação e medidas de acesso adequadas e apreciação ética. A versão anterior protegida permanece disponível separadamente. Não houve publicação nesta revisão. Os arquivos `LEIA_PRIMEIRO_*` e a auditoria antiga são históricos; use este README e o manual atualizado para esta versão.
