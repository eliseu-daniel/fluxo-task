# FluxoTask

Sistema de Gestão de Tarefas Corporativas — backend em NestJS + Prisma + PostgreSQL.

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- pnpm

## Estrutura do Projeto

```
backend/
├── prisma/
│   ├── schema.prisma          # Modelos, enums e relações do banco
│   └── seed.ts                # Dados iniciais (admin, setores, etiquetas)
├── src/
│   ├── main.ts                # Bootstrap da aplicação
│   ├── app.module.ts          # Módulo raiz (importa todos os módulos)
│   ├── prisma/                # PrismaService (conexão com o banco)
│   ├── auth/                  # Login JWT e recuperação de senha
│   ├── users/                 # CRUD de usuários (gestor/funcionário)
│   ├── setores/               # CRUD de setores/equipes
│   ├── etiquetas/             # CRUD de etiquetas (labels)
│   ├── tarefas/               # CRUD, Kanban, assumir/liberar, progresso
│   ├── checklists/            # Itens de checklist por tarefa
│   ├── comentarios/           # Comentários com @menções
│   ├── anexos/                # Upload de arquivos (multer)
│   ├── dependencias/          # Dependências entre tarefas
│   ├── subtarefas/            # Tarefa pai → tarefas filhas
│   ├── notificacoes/          # Notificações do sistema
│   ├── horas/                 # Time tracking (início/pausa/término)
│   ├── templates/             # Modelos de tarefas pré-definidos
│   ├── logs/                  # Auditoria completa do sistema
│   ├── historico/             # Histórico de alterações por tarefa
│   ├── dashboard/             # Visão geral (gestor + funcionário)
│   └── common/                # Guards JWT/Roles, decorators, filter
├── uploads/                   # Arquivos enviados pelos usuários
├── .env                       # Variáveis de ambiente
├── package.json
├── tsconfig.json
└── nest-cli.json
```

## Configuração

### 1. Banco de Dados

Edite o arquivo `backend/.env` com sua conexão PostgreSQL:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/fluxotask?schema=public"
JWT_SECRET="sua-chave-secreta-aqui"
JWT_EXPIRATION="8h"
PORT=3000
```

### 2. Instalar dependências

```bash
cd backend
pnpm install
```

### 3. Criar as tabelas

```bash
pnpm exec prisma migrate dev --name init
```

### 4. Popular o banco (dados iniciais)

```bash
pnpm exec ts-node prisma/seed.ts
```

Isso cria:

- Setores: Administrativo, Desenvolvimento, Marketing, Design, Suporte
- Usuário admin: `admin@fluxotask.com` / `123456`
- Etiquetas: urgente, bug, melhoria, financeiro, marketing, etc.

### 5. Iniciar o servidor

```bash
pnpm start:dev
```

A API roda em `http://localhost:3000/api`

## Rodar com Docker Compose

### Pré-requisitos

- **Docker** e **Docker Compose** instalados
- Arquivo `.env` configurado (obrigatório)

### Passo 1: Configurar o arquivo `.env`

```bash
cp .env_example .env
```

Editar se necessário. Padrão está pronto para Docker.

### Passo 2: Resetar o PostgreSQL (primeira execução)

```bash
# Parar e remover containers + volumes
docker compose down -v

# Iniciar apenas o PostgreSQL
docker compose up -d postgres

# Aguardar PostgreSQL ficar pronto (~10s)
sleep 10
```

### Passo 3: Iniciar o backend

```bash
docker compose up -d backend
```

Isso inicia o container do backend.

### Passo 4: Acompanhar o progresso

```bash
docker compose logs -f backend
```

### Passo 5: Criar as migrations e tabelas

```bash
docker compose exec backend pnpm exec prisma migrate dev --name init
```

Isso cria o diretório `prisma/migrations/`, gera a migration inicial, e cria as tabelas no banco.

### Passo 6: Popular o banco de dados

```bash
docker compose exec backend pnpm exec ts-node prisma/seed.ts
```

Isso cria:

- Setores: Administrativo, Desenvolvimento, Marketing, Design, Suporte
- Usuário admin: `admin@fluxotask.com` / `123456`
- Etiquetas: urgente, bug, melhoria, financeiro, marketing, etc.

### ✅ Pronto!

A API estará disponível em `http://localhost:3000/api`

**Login padrão:**

```
Email: admin@fluxotask.com
Senha: 123456
```

### Por que resetar o PostgreSQL?

Quando você inicia `docker compose up -d` pela primeira vez, o PostgreSQL é criado mas pode ficar com estado inconsistente (problema de collation). Resetar com `docker compose down -v` limpa completamente e permite um setup limpo da migration.

### O que cada container faz

| Container            | Imagem               | Função                          |
| -------------------- | -------------------- | ------------------------------- |
| `fluxotask_postgres` | `postgres:16-alpine` | Banco de dados                  |
| `fluxotask_backend`  | Dockerfile local     | API NestJS (Node 22, pnpm 9.15) |

**Sequência de inicialização do backend:**

1. Instala dependências (`pnpm install`)
2. Gera cliente Prisma (`pnpm exec prisma generate`)
3. Executa migrations (`pnpm exec prisma migrate deploy`)
4. Inicia servidor (`pnpm start:dev`)

### Volumes

| Volume                 | Objetivo                            |
| ---------------------- | ----------------------------------- |
| `postgres_data`        | Persistência do banco de dados      |
| `node_modules` (named) | Cache de dependências (performance) |
| `./uploads` (bind)     | Arquivos enviados pelos usuários    |
| `.` (bind)             | Código-fonte (live reload)          |

### Comandos Úteis

```bash
# Ver status dos containers
docker-compose ps

# Visualizar logs
docker-compose logs -f backend          # apenas backend
docker-compose logs -f postgres         # apenas postgres
docker-compose logs -f                  # todos

# Terminal do backend
docker-compose exec backend sh

# Executar comandos no backend
docker-compose exec backend pnpm exec prisma studio    # Interface gráfica do BD
docker-compose exec backend pnpm build                 # Compilar
docker-compose exec backend pnpm lint                  # Linter

# Parar containers
docker-compose down                     # Mantém volumes
docker-compose down -v                  # Remove tudo (limpa BD)

# Reconstruir imagem
docker-compose build

# Reiniciar um container
docker-compose restart backend
```

### Solução de Problemas

**Porta 3000 já em uso:**

```bash
# Usar porta diferente
PORT=3001 docker-compose up -d
```

**Porta 5432 já em uso:**

```bash
# Usar porta diferente no .env
POSTGRES_PORT=5433
docker-compose up -d
```

**Resetar banco de dados:**

```bash
docker-compose down -v    # Remove tudo
docker-compose up -d      # Cria novo
```

**Ver qual container falhou:**

```bash
docker-compose logs backend
docker-compose logs postgres
```

### Detalhes Técnicos

#### Dockerfile

- **Base:** `node:22-alpine` — imagem leve e otimizada
- **pnpm:** Versão **9.15.4** (fixada para evitar incompatibilidades)
- **Estratégia de cache:**
  - Copia `package.json` e `pnpm-lock.yaml` primeiro
  - Instala dependências (reutiliza cache se não houver mudanças)
  - Copia projeto completo
- **Comando padrão:** `sh` (sem inicialização automática)
  - A inicialização é controlada pelo `docker-compose.yml`

#### Docker Compose

- **PostgreSQL 16** com alpine (otimizado, ~40MB)
- **Volumes nomeados:**
  - `node_modules` — evita sincronização lenta com host (Windows/Mac)
  - `postgres_data` — persiste dados entre reinicializações
  - `./uploads` — bind mount para acesso no host
  - `.` (projeto) — bind mount com live reload
- **Network:** Automática (containers se comunicam pelo nome)
- **Dependências:** backend aguarda postgres estar saudável antes de iniciar

## Scripts Disponíveis

| Comando                        | Descrição                                   |
| ------------------------------ | ------------------------------------------- |
| `pnpm start:dev`               | Inicia em modo desenvolvimento (hot reload) |
| `pnpm build`                   | Compila o projeto                           |
| `pnpm start:prod`              | Inicia em produção                          |
| `pnpm exec prisma studio`      | Abre interface gráfica do banco             |
| `pnpm exec prisma migrate dev` | Cria/atualiza migrações                     |
| `pnpm exec prisma generate`    | Gera o Prisma Client                        |

## Autenticação

Todas as rotas (exceto login) exigem token JWT no header:

```
Authorization: Bearer <token>
```

### Login

```bash
POST /api/auth/login
{
  "email": "admin@fluxotask.com",
  "senha": "123456"
}
```

Resposta:

```json
{
  "access_token": "eyJhbG...",
  "usuario": { "id": 1, "nome": "Administrador", "tipo": "gestor" }
}
```

## Rotas da API

> **Legenda:** 👤 Todos (qualquer autenticado) | ⭐ Apenas gestor

### Autenticação

| Método | Rota                        | Descrição             | Acesso  |
| ------ | --------------------------- | --------------------- | ------- |
| POST   | `/api/auth/login`           | Login                 | Público |
| POST   | `/api/auth/recuperar-senha` | Solicitar redefinição | Público |

### Usuários

| Método | Rota                          | Descrição                  | Acesso |
| ------ | ----------------------------- | -------------------------- | ------ |
| GET    | `/api/usuarios/me`            | Meu perfil                 | 👤     |
| PATCH  | `/api/usuarios/me`            | Atualizar meu perfil       | 👤     |
| GET    | `/api/usuarios`               | Listar todos               | ⭐     |
| GET    | `/api/funcionarios`           | Listar apenas funcionários | ⭐     |
| GET    | `/api/usuarios/:id`           | Buscar usuário             | 👤     |
| POST   | `/api/usuarios`               | Criar usuário              | ⭐     |
| PATCH  | `/api/usuarios/:id`           | Atualizar dados            | ⭐     |
| PATCH  | `/api/usuarios/:id/desativar` | Desativar (sem apagar)     | ⭐     |
| PATCH  | `/api/usuarios/:id/ativar`    | Reativar                   | ⭐     |

### Setores

| Método | Rota               | Descrição      | Acesso |
| ------ | ------------------ | -------------- | ------ |
| GET    | `/api/setores`     | Listar setores | 👤     |
| POST   | `/api/setores`     | Criar setor    | ⭐     |
| PATCH  | `/api/setores/:id` | Atualizar      | ⭐     |
| DELETE | `/api/setores/:id` | Excluir        | ⭐     |

### Etiquetas

| Método | Rota                 | Descrição        | Acesso |
| ------ | -------------------- | ---------------- | ------ |
| GET    | `/api/etiquetas`     | Listar etiquetas | 👤     |
| POST   | `/api/etiquetas`     | Criar etiqueta   | ⭐     |
| PATCH  | `/api/etiquetas/:id` | Atualizar        | ⭐     |
| DELETE | `/api/etiquetas/:id` | Excluir          | ⭐     |

### Tarefas — Fluxo do Funcionário

| Método | Rota                          | Descrição                                                  | Acesso |
| ------ | ----------------------------- | ---------------------------------------------------------- | ------ |
| GET    | `/api/tarefas`                | Listar tarefas (filtros: ?status=&setorId=&responsavelId=) | 👤     |
| GET    | `/api/tarefas/buscar?q=texto` | Busca textual                                              | 👤     |
| GET    | `/api/tarefas/:id`            | Detalhes completos                                         | 👤     |
| PATCH  | `/api/tarefas/:id/assumir`    | **Assumir** tarefa para si                                 | 👤     |
| PATCH  | `/api/tarefas/:id/liberar`    | **Devolver** tarefa ao quadro                              | 👤     |
| PATCH  | `/api/tarefas/:id/status`     | Alterar status `{ "status": "..." }`                       | 👤     |
| PATCH  | `/api/tarefas/:id/progresso`  | Atualizar % `{ "percentual": 75 }`                         | 👤     |

### Tarefas — Gestão do Gestor

| Método | Rota               | Descrição      | Acesso |
| ------ | ------------------ | -------------- | ------ |
| POST   | `/api/tarefas`     | Criar tarefa   | ⭐     |
| PATCH  | `/api/tarefas/:id` | Editar tarefa  | ⭐     |
| DELETE | `/api/tarefas/:id` | Excluir tarefa | ⭐     |

### Checklist

| Método | Rota                          | Descrição                 | Acesso |
| ------ | ----------------------------- | ------------------------- | ------ |
| GET    | `/api/tarefas/:id/checklists` | Listar itens              | 👤     |
| POST   | `/api/tarefas/:id/checklists` | Criar item                | 👤     |
| PATCH  | `/api/checklists/:id`         | Marcar concluído / editar | 👤     |
| DELETE | `/api/checklists/:id`         | Remover                   | 👤     |

### Comentários

| Método | Rota                           | Descrição                                    | Acesso |
| ------ | ------------------------------ | -------------------------------------------- | ------ |
| GET    | `/api/tarefas/:id/comentarios` | Listar comentários                           | 👤     |
| POST   | `/api/tarefas/:id/comentarios` | Criar (`mensagem` + opcional `mencoesIds[]`) | 👤     |
| DELETE | `/api/comentarios/:id`         | Remover                                      | 👤     |

### Anexos

| Método | Rota                      | Descrição                  | Acesso |
| ------ | ------------------------- | -------------------------- | ------ |
| POST   | `/api/tarefas/:id/anexos` | Upload (multipart: `file`) | 👤     |
| GET    | `/api/tarefas/:id/anexos` | Listar anexos              | 👤     |
| DELETE | `/api/anexos/:id`         | Remover                    | 👤     |

### Dependências / Subtarefas

| Método | Rota                            | Descrição           | Acesso |
| ------ | ------------------------------- | ------------------- | ------ |
| POST   | `/api/tarefas/:id/dependencias` | Criar dependência   | ⭐     |
| GET    | `/api/tarefas/:id/dependencias` | Listar dependências | 👤     |
| POST   | `/api/tarefas/:id/subtarefas`   | Criar subtarefa     | ⭐     |
| GET    | `/api/tarefas/:id/subtarefas`   | Listar subtarefas   | 👤     |

### Notificações

| Método | Rota                          | Descrição                  | Acesso |
| ------ | ----------------------------- | -------------------------- | ------ |
| GET    | `/api/notificacoes`           | Listar minhas notificações | 👤     |
| GET    | `/api/notificacoes/nao-lidas` | Contar não lidas           | 👤     |
| PATCH  | `/api/notificacoes/:id/lida`  | Marcar como lida           | 👤     |
| PATCH  | `/api/notificacoes/ler-todas` | Marcar todas como lidas    | 👤     |

### Time Tracking

| Método | Rota                     | Descrição                      | Acesso |
| ------ | ------------------------ | ------------------------------ | ------ |
| POST   | `/api/tarefas/:id/horas` | Registrar início/pausa/término | 👤     |
| GET    | `/api/tarefas/:id/horas` | Horas de uma tarefa            | 👤     |
| GET    | `/api/minhas-horas`      | Minhas horas registradas       | 👤     |

### Dashboard

| Método | Rota                         | Descrição                                  | Acesso |
| ------ | ---------------------------- | ------------------------------------------ | ------ |
| GET    | `/api/dashboard/gestor`      | Visão geral (gráficos)                     | ⭐     |
| GET    | `/api/dashboard/funcionario` | Minhas tarefas, disponíveis, vencendo hoje | 👤     |

### Auditoria

| Método | Rota                         | Descrição                 | Acesso |
| ------ | ---------------------------- | ------------------------- | ------ |
| GET    | `/api/tarefas/:id/historico` | Histórico da tarefa       | 👤     |
| GET    | `/api/logs`                  | Logs completos do sistema | ⭐     |

### Templates

| Método | Rota                 | Descrição        | Acesso |
| ------ | -------------------- | ---------------- | ------ |
| GET    | `/api/templates`     | Listar templates | 👤     |
| POST   | `/api/templates`     | Criar template   | ⭐     |
| PATCH  | `/api/templates/:id` | Atualizar        | ⭐     |
| DELETE | `/api/templates/:id` | Excluir          | ⭐     |

## Banco de Dados

O script SQL completo está em `backend/fluxoTask.sql` com:

- **16 tabelas**: setores, usuarios, tarefas, etiquetas, checklists, comentarios, anexos, historico, dependencias, subtarefas, notificacoes, horas_trabalhadas, templates, logs_sistema + tabelas pivot
- **Enums**: tipo_usuario, status_tarefa, prioridade_tarefa, status_usuario
- **Índices**: performance e busca textual (GIN com português)
- **Triggers**: updated_at automático e auditoria de tarefas
- **Views**: dashboards de gestor e funcionário

## Stack

| Camada       | Tecnologia      |
| ------------ | --------------- |
| Runtime      | Node.js         |
| Framework    | NestJS          |
| ORM          | Prisma          |
| Banco        | PostgreSQL      |
| Autenticação | JWT + Passport  |
| Validação    | class-validator |
| Upload       | Multer          |
