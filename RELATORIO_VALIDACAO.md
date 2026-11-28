# Relatório de validação — CalmTEA-WoZ-v1.1

Base: pacote experimental v1 derivado do commit original 0ba6849dcfdb977d7be8017e102272d3fb051b56. A revisão simplifica somente a publicação e a comunicação experimental. Nenhum projeto remoto ou repositório foi alterado.

## Verificações executadas

- Transpilação sintática TS/TSX: 10 arquivos sem diagnósticos de erro. Não equivale a typecheck completo.
- Teste isolado de `ozRemote.ts` com cliente Supabase simulado: geração de identificadores distintos, validação de identificador, prefixo de canal exclusivo, bloqueio de envio antes da conexão, envio simulado, filtragem de mensagens inválidas/antigas, fechamento e bloqueio de envio após fechamento: aprovados.
- Script original `scripts/verificar_integridade.py`: 37 telas, 35 cenários de QA, 42 frases V43 preservadas e 6 da frustração revisadas na versão original, miniaturas, áudios, retratos, favoritos e OP01: aprovado.
- Comparação dos 36 arquivos de recursos públicos com o ZIP original: todos idênticos byte a byte. O inventário `screenRegistry.ts` também é idêntico.
- Os componentes dos mockups (`WozScenarios.tsx` e CSS) permanecem os mesmos da v1. O componente original T19 e o fluxo T12 continuam reutilizados.
- Removidas da nova cópia as dependências operacionais de Auth, RPC e script SQL; os parâmetros públicos originais foram reutilizados. A versão v1 protegida não foi alterada.

## Limitações e pendências

- A instalação online das dependências não concluiu no ambiente; a tentativa offline retornou ENOTCACHED. Build Vite e typecheck completo não executados. Não há lockfile novo gerado.
- Testes reais de navegação, comunicação em dois dispositivos, publicação Vercel, funcionamento atual do projeto Supabase e regressão em navegador não foram executados.
- Canal público com identificador aleatório; não é autenticado, não oferece revogação no servidor e não deve ser tratado como proteção adequada a uma coleta formal sem avaliação e medidas adicionais. Não são criadas tabelas, contas ou registros de pesquisa. O serviço pode tratar metadados técnicos e tem limites compartilhados com a versão original.
- Antes de qualquer coleta com participantes reais, validar o protocolo e a modalidade técnica em consonância com a apreciação ética aplicável.
