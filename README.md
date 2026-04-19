# My Hono Database API

A fast, lightweight backend API built with **[Hono](https://hono.dev/)**, **[Bun](https://bun.sh/)**, and **[Drizzle ORM](https://orm.drizzle.team/)**. It uses **PostgreSQL** with the `pgvector` extension for storing vector embeddings, enabling fast similarity search for AI applications. It leverages a local **[LM Studio](https://lmstudio.ai/)** instance for creating text embeddings without expensive LLM API costs.

## 🚀 Features

- **Hono** web framework running on the high-performance **Bun** runtime.
- **Vector Search** powered by `pgvector` and PostgreSQL.
- **Drizzle ORM** for type-safe database interactions.
- Integrates with **LM Studio** (local OpenAI-compatible API) for generating vector embeddings.
- Dockerized Postgres database for an easy local setup.

## 📋 Prerequisites

Make sure you have the following installed to run this project:

- [Bun](https://bun.sh/) (Runtime & Package Manager)
- [Docker](https://www.docker.com/) & Docker Compose
- [LM Studio](https://lmstudio.ai/) (Running a local embedding model like `nomic-embed-text-v1.5`)

## 🛠️ Setup & Installation

**1. Clone the repository and install dependencies**

```bash
bun install
```

**2. Start the Database**
Spin up the `pgvector` PostgreSQL container:

```bash
docker compose up -d
```

**3. Apply Database Migrations**
To generate and run the Drizzle schema migrations:

```bash
bun run db:generate
bun run db:migrate
```

**4. Start LM Studio**

- Open **LM Studio**.
- Load the `nomic-embed-text-v1.5` text embedding model.
- Start the Local Server on `http://127.0.0.1:1234/v1`.

**5. Start the Development Server**
Launch the Hono application:

```bash
bun run dev
```

The server will start at `http://localhost:8080`.

## 📖 API Endpoints

### 1. Add a Product (`POST /api/products`)

Adds a product to the database and automatically generates it's vector embedding based on the description.

**Request Body:**

```json
{
  "name": "Wireless Mouse",
  "description": "Ergonomic 2.4Ghz wireless optical mouse with USB receiver."
}
```

### 2. Search Products (`POST /api/search`)

Performs a semantic similarity search using cosine distance to find the products that match the query text.

**Request Body:**

```json
{
  "query": "comfortable computer mouse"
}
```

## 📦 Scripts

- `bun run dev`: Starts the local Hono server using `src/index.ts`.
- `bun run db:generate`: Generates Drizzle migration files based on schema changes.
- `bun run db:migrate`: Applies migrations to the PostgreSQL database.
- `bun run db:studio`: Opens Drizzle Studio to visually inspect and manage your data.

## 💡 Technologies Used

- Framework: [Hono](https://hono.dev/)
- Runtime: [Bun](https://bun.sh/)
- ORM: [Drizzle](https://orm.drizzle.team/)
- Database: PostgreSQL & [pgvector](https://github.com/pgvector/pgvector)
- Embeddings: [OpenAI SDK](https://github.com/openai/openai-node) & LM Studio
