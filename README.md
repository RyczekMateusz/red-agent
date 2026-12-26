# RED Agent

[![CI](https://github.com/RyczekMateusz/red-agent/actions/workflows/ci.yml/badge.svg)](https://github.com/RyczekMateusz/red-agent/actions/workflows/ci.yml)

A web app for running Cyberpunk RED tabletop sessions. Each player's phone acts as their Agent, the device their character carries in the game. The Game Master (GM) runs the session from a panel on a laptop.

Players don't create accounts, they just pick their character. Changes show up live on both sides. The app's interface is in Polish.

## Features

### Player's phone

- **Character:** HP, armor, cash and the current penalty for injuries. Players enter the damage they take, and the app works out the new HP and penalty.
- **Backpack:** every item has a photo, stats, a description and what it does. Ammo is tracked separately for each weapon.
- **Messages:** a contact list and separate conversations with NPCs, including images.
- **Market:** when the GM opens a market, players browse the stock, fill a cart and buy without waiting for approval.

### GM panel

- **Party:** a view of all characters that stays on screen, with HP and cash the GM can change.
- **Market builder:** the GM types a few keywords, such as "armory", and picks a market size. An AI model selects matching items from the database, and the GM reviews and edits the stock before opening the market. During the session the GM sees who bought what and can undo a purchase.
- **Items:** a searchable database with tags, photos and stats.
- **NPCs:** notes that players can see, secret notes for the GM only, and replies to players written as the NPC.
- **Combat:** initiative, rounds and turns, with damage reduced by armor and armor that wears down when it is pierced.

### Under the hood

- **Purchases are all or nothing.** Cash, stock and the player's items change in one database transaction, so two players can't buy the same last item.
- **The AI model only suggests.** It returns item IDs, the server checks them and takes prices from the database. If the model doesn't respond, items are drawn by tags instead.
- **Secrets stay on the server.** Secret NPC notes and enemy HP are never sent to players.

## Tech stack

| Area     | Tools                                                                       |
| -------- | --------------------------------------------------------------------------- |
| Frontend | React 19, Vite, TypeScript, Tailwind CSS 4, TanStack Query, TanStack Router |
| Backend  | NestJS 12, TypeScript, Zod, Socket.IO, Claude API (Claude Haiku)            |
| Database | PostgreSQL 18, Prisma 7                                                     |
| Testing  | Vitest, Supertest                                                           |
| Tooling  | npm workspaces, Docker, GitHub Actions, Oxlint, Prettier                    |

## Getting started

You need Node.js 26 and a running Docker with Docker Compose.

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/RyczekMateusz/red-agent.git
   cd red-agent
   npm ci
   ```

2. Create the configuration file, then replace `HASLO_DO_BAZY` (the database password placeholder) with your own password. Use the same one in both places:

   ```bash
   cp api/.env.example api/.env
   ```

   Use only letters and digits, because the password is part of the `DATABASE_URL` address.

3. Start the database, generate the Prisma client and run the migrations:

   ```bash
   cd api
   docker compose up -d --wait
   npx prisma generate
   npx prisma migrate deploy
   cd ..
   ```

4. Start the server and the frontend:

   ```bash
   npm run dev
   ```

Open <http://localhost:5173>. To check that the server and the database are connected, open <http://localhost:3000/api/health>.

To stop the database, run `docker compose stop` in the `api` directory. The data stays in a Docker volume.

### Production build

In the production build, NestJS also serves the frontend, so everything runs on one port, <http://localhost:3000>:

```bash
npm run build
npm run start:prod -w api
```

## Tests

The e2e tests use a separate database, `red_test`. Set it up once, while the container is running:

```bash
cp api/.env.test.example api/.env.test   # set the same password as in api/.env
cd api
docker compose exec db createdb -U red red_test
npm run db:test:migrate
cd ..
```

After that, run:

```bash
npm test
```

## Main commands

Run all of them from the root directory.

| Command         | What it does                                                               |
| --------------- | -------------------------------------------------------------------------- |
| `npm run dev`   | Starts the server and the frontend, and reloads them on changes            |
| `npm run build` | Builds the frontend and the server                                         |
| `npm run lint`  | Checks the code with Oxlint                                                |
| `npm test`      | Runs the server's unit and e2e tests                                       |
| `npm run types` | Generates the API types for the frontend; run it after changing a response |

## Project structure

```text
api/                  NestJS server
  prisma/             database schema and migrations
  src/                application modules
  test/               e2e tests
  compose.yaml        PostgreSQL for local development
web/                  React frontend
  src/components/     components
  src/lib/            API client and generated types
  src/theme.css       design tokens
.github/workflows/    CI
Dockerfile            image with the server and the built frontend
```

## How types get from the backend to the frontend

Each response shape is described once, as a Zod schema in `api`. An OpenAPI document is generated from it, and the document is turned into `web/src/lib/api-schema.d.ts`. CI regenerates this file and fails if it differs from the committed version, so the frontend's types can't silently drift from the API.

## Legal notice

This is a private, unofficial fan project, not affiliated with R. Talsorian Games or CD PROJEKT RED. The repository contains no text, tables or artwork from the rulebooks.
