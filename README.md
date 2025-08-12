# Task Queue Lite – Dashboard (Next) + Worker (Node)

## Visão Geral
Fila de tarefas simples com SQLite, worker em ts-node e dashboard Next.

## Funcionalidades
- Enfileirar tarefas via script
- Worker que processa 1 job/vez
- Dashboard para monitorar status

## Tecnologias Utilizadas
- Next.js 14
- better-sqlite3
- ts-node
- concurrently

## Pré-requisitos
Node.js 18+ e pnpm

## Como Executar
Clone o repositório:
```bash
git clone https://github.com/seu-usuario/task-queue-lite.git
cd task-queue-lite
```

Instale as dependências:
```bash
pnpm install
```

Execute em modo de desenvolvimento:
```bash
pnpm dev
```

Acesse no navegador:
```text
http://localhost:5179
```

## Scripts Disponíveis
- `pnpm dev` – Roda dashboard e worker
- `pnpm enqueue` – Enfileira job de exemplo
- `pnpm build` / `pnpm start`

## Estrutura do Projeto
```
app/
  page.tsx
src/
  db.ts
  worker.ts
  enqueue.ts
queue.db (gerado)
package.json
tsconfig.json
```

## Habilidades Demonstradas
Sistemas assíncronos, filas, consistência eventual e UI de observabilidade.
