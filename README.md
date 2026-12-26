# RED Agent

[![CI](https://github.com/RyczekMateusz/red-agent/actions/workflows/ci.yml/badge.svg)](https://github.com/RyczekMateusz/red-agent/actions/workflows/ci.yml)

Aplikacja webowa do prowadzenia sesji RPG w systemie Cyberpunk RED. Telefon gracza udaje Agenta, czyli urządzenie, które jego postać nosi w grze. Mistrz Gry (MG) prowadzi sesję z panelu na laptopie.

Całość działa na laptopie MG w lokalnej sieci Wi-Fi. Gracze nie zakładają kont, tylko otwierają link i wybierają swoją postać.

## Stan projektu

Projekt jest na wczesnym etapie: działa szkielet, a funkcje do gry dopiero powstają.

**Działa:**

- serwer NestJS połączony z bazą PostgreSQL i endpoint `GET /api/health`, który sprawdza oba
- strona w React, która pokazuje stan serwera
- typy odpowiedzi API generowane z backendu i używane na froncie
- test e2e na osobnej bazie, CI w GitHub Actions i obraz Dockera

**W planach, w tej kolejności:**

1. Karta postaci: HP, pancerz, gotówka i plecak.
2. Zmiany na żywo między telefonami a panelem MG (Socket.IO).
3. Baza przedmiotów i targ z koszykiem. Ofertę targu pomoże ułożyć model AI, a bez niego zadziała losowanie po tagach.
4. NPC, kontakty i wiadomości ze zdjęciami.
5. Walka: inicjatywa, tury i obrażenia.

## Technologie

| Część     | Użyte narzędzia                                            |
| --------- | ---------------------------------------------------------- |
| Front     | React 19, Vite, TypeScript, Tailwind CSS 4, TanStack Query |
| Backend   | NestJS 12, TypeScript, Zod                                 |
| Baza      | PostgreSQL 18, Prisma 7                                    |
| Testy     | Vitest, Supertest                                          |
| Narzędzia | npm workspaces, Docker, GitHub Actions, Oxlint, Prettier   |

## Uruchomienie

Potrzebujesz Node.js 26 i uruchomionego Dockera z Docker Compose.

1. Pobierz repozytorium i zainstaluj paczki:

   ```bash
   git clone https://github.com/RyczekMateusz/red-agent.git
   cd red-agent
   npm ci
   ```

2. Utwórz plik z konfiguracją, a potem zamień w nim `HASLO_DO_BAZY` na własne hasło, w obu miejscach to samo:

   ```bash
   cp api/.env.example api/.env
   ```

   Użyj w haśle samych liter i cyfr, bo jest ono częścią adresu w `DATABASE_URL`.

3. Uruchom bazę, wygeneruj klienta Prisma i wykonaj migracje:

   ```bash
   cd api
   docker compose up -d --wait
   npx prisma generate
   npx prisma migrate deploy
   cd ..
   ```

4. Uruchom serwer i front:

   ```bash
   npm run dev
   ```

Otwórz <http://localhost:5173>. Napis „Serwer ok” oznacza, że front, serwer i baza są połączone. API działa pod adresem <http://localhost:3000/api>.

Bazę zatrzymasz poleceniem `docker compose stop` w katalogu `api`. Dane zostają w wolumenie Dockera.

### Wersja zbudowana

NestJS serwuje wtedy także front, więc wszystko działa na jednym porcie, <http://localhost:3000>:

```bash
npm run build
npm run start:prod -w api
```

## Testy

Testy e2e używają osobnej bazy `red_test`. Przygotuj ją raz, przy uruchomionym kontenerze:

```bash
cp api/.env.test.example api/.env.test   # wpisz to samo hasło co w api/.env
cd api
docker compose exec db createdb -U red red_test
npm run db:test:migrate
cd ..
```

Potem wystarczy:

```bash
npm test
```

## Najważniejsze polecenia

Wszystkie uruchamiasz w głównym katalogu.

| Polecenie       | Co robi                                                     |
| --------------- | ----------------------------------------------------------- |
| `npm run dev`   | Uruchamia serwer i front z odświeżaniem po zmianach         |
| `npm run build` | Buduje front i serwer                                       |
| `npm run lint`  | Sprawdza kod Oxlintem                                       |
| `npm test`      | Uruchamia testy jednostkowe i e2e serwera                   |
| `npm run types` | Generuje typy API dla frontu; uruchom po zmianie odpowiedzi |

## Struktura

```text
api/                  serwer NestJS
  prisma/             schemat bazy i migracje
  src/                moduły aplikacji
  test/               testy e2e
  compose.yaml        PostgreSQL do pracy lokalnej
web/                  front w React
  src/components/     komponenty
  src/lib/            klient API i wygenerowane typy
  src/theme.css       tokeny z projektu graficznego
.github/workflows/    CI
Dockerfile            obraz z serwerem i zbudowanym frontem
```

## Jak typy trafiają z backendu na front

Kształt odpowiedzi jest opisany raz, schematem Zod w `api`. Z niego powstaje dokument OpenAPI, a z dokumentu plik `web/src/lib/api-schema.d.ts`. CI generuje ten plik od nowa i kończy się błędem, jeśli różni się od wersji w repozytorium. Dzięki temu front nie może po cichu rozjechać się z API.

## Informacja o prawach

To prywatny, nieoficjalny projekt fanowski, niezwiązany z R. Talsorian Games ani CD PROJEKT RED. Repozytorium nie zawiera tekstów, tabel ani ilustracji z podręczników.
