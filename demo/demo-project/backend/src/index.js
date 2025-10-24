const express = require('express');
const { validateName, nameSchema, ajv } = require('./validator');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/healthz', (_req, res) => {
  res.json({ ok: true });
});

app.get('/schema/name', (_req, res) => {
  res.json(nameSchema);
});

app.post('/api/name', (req, res) => {
  const isValid = validateName(req.body);

  if (!isValid) {
    return res.status(400).json({
      ok: false,
      errors: ajv.errorsText(validateName.errors, { separator: '\n' }),
      details: validateName.errors
    });
  }

  const { firstname, lastname } = req.body;

  return res.json({
    ok: true,
    fullname: `${firstname} ${lastname}`.trim()
  });
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ ok: false, error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`API listening at http://0.0.0.0:${port}`);
});
