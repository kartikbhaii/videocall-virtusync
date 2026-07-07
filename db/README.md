Database setup for VirtuSync

1. Copy `.env.example` to `.env` and adjust values if needed.

2. Start a local Postgres using Docker Compose:

```bash
npm run db:up
```

3. Initialize the database schema:

```bash
npm run init-db
```

4. Stop the database when done:

```bash
npm run db:down
```

If you prefer to use a remote Postgres, set `DB_URL` in `.env` instead of the `PG_*` values.
