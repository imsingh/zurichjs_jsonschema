# JSON Schema Demo Backend

A minimal Express API that validates `{ firstname, lastname }` payloads with JSON Schema at runtime using [Ajv](https://ajv.js.org/).

## Endpoints

- `GET /healthz` – basic health check.
- `GET /schema/name` – returns the JSON Schema used for validation.
- `POST /api/name` – validates the request body against the schema and returns the concatenated `fullname` when valid.

## Local development

```bash
npm install
npm start
```

Then send a request:

```bash
curl -X POST http://localhost:3000/api/name \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"Ada","lastname":"Lovelace"}'
```

Run the lightweight tests with:

```bash
npm test
```
