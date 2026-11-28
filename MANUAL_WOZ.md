# Manual do pesquisador — CalmTEA-WoZ-v1.1 simplificada

## Publicar (uma única vez)

- Extraia o pacote. Envie a pasta extraída ao repositório experimental `devmoura/calmtea-woz-v1`. Não envie somente o ZIP e não utilize o repositório original `calmtea-prototipo`. Se já houver código no repositório experimental, faça commit normal da atualização, preservando seu histórico. Não use force push.
- Na Vercel, escolha Add New → Project, importe `calmtea-woz-v1`, mantenha Framework Vite, Root Directory `./`, Build Command `npm run build`, Output Directory `dist`, Node 22.x atualizado. Clique em Deploy. A instalação das dependências é realizada pela Vercel.
- Não é necessário criar um projeto Supabase, executar SQL, cadastrar operador ou participante nem preencher variáveis de ambiente. O código utiliza por padrão os mesmos parâmetros públicos do protótipo original. O serviço deve continuar operacional e admitir Broadcast público. Se a conexão falhar, verifique o serviço existente antes de qualquer alteração, sem desativar controles de segurança.
- A URL da publicação é definida pela Vercel. A rota `/operador` abre o painel, `/` abre o CalmTEA e `/?ensaio=local` abre os controles de ensaio local. O endereço exato depende do deploy.

## Ensaio remoto (dados fictícios)

1. Abra `/operador` em seu computador. Clique em Criar sessão e copie o link individual.
2. Abra esse link em um segundo dispositivo, preferencialmente smartphone em outra rede. Clique em Entrar na sessão. Explore o CalmTEA, habilite a simulação acústica, conceda a permissão demonstrativa e habilite os convites. Clique em Estou pronto para iniciar. A permissão demonstrativa não acessa o microfone.
3. No painel, aguarde o status conectado. Clique em Iniciar cenário 1 — feed. Explore Conecta: navegação, rolagem, curtidas, salvos e detalhes. Após a concordância para continuar, clique em Acionar convite T19. Teste Quero apoio, Estou bem, Agora não e o fechamento. Verifique que o botão de retorno conserva a atividade anterior.
4. Clique em Iniciar cenário 2 — agenda. Explore Minha rotina: tarefas, detalhes, local. Apresente previamente a mudança fictícia como parte da história, clique em Mudança de local e só então acione T19. Teste o retorno à agenda sem perda do estado.
5. Teste pausa, retomada voluntária, reinício e encerramento. Encerre no celular e feche o canal no computador; crie novo link para cada novo ensaio. Fechar a sessão local não revoga o canal público no servidor.

O painel envia comandos técnicos e recebe confirmações de exibição/processamento; não transmite escolhas de apoio, autorrelato ou respostas de feedback. O registro do painel é temporário em memória, não constitui resultado de pesquisa. A versão simplificada usa canais com prefixo exclusivo `woz-v11-demo-` para não colidir com a versão original. Compartilhar o serviço implica compartilhar seus limites de disponibilidade e uso. Não há garantia de isolamento de segurança ou autenticação por identidade. Não compartilhe o link com terceiros; não insira informações reais. O protocolo de pesquisa do TCC exige que a modalidade e as medidas de proteção sejam avaliadas antes da coleta formal, ou que seja adotada alternativa adequada sem canal público. A versão simplificada não é, por si só, uma liberação ética ou técnica.

## Rodar localmente

Instale Node.js 22 LTS atualizado. Na raiz da pasta: `npm install`, `npm run build`, `npm run check:types`, `npm run dev`. Use a URL indicada pelo Vite (configuração original: porta 8443) com `/?ensaio=local`. Neste modo, não há necessidade de Supabase. Os controles locais são de demonstração, não um procedimento remoto validado.

## Validação pendente

Compile na Vercel e ensaie em dois dispositivos. Confira permissões desativadas, convites dispensados, retorno ao ponto anterior, mudança de cenário, recusa, pausas, encerramento, perda de conexão, novas sessões e funcionamento da versão original. O relatório separa os testes estáticos já realizados dos testes de execução ainda necessários.
