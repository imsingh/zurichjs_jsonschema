const Ajv = require('ajv');

const ajv = new Ajv({ allErrors: true, strict: false });

const nameSchema = {
  $id: "https://example.com/schemas/name.json",
  type: "object",
  properties: {
    firstname: { type: "string", minLength: 1 },
    lastname: { type: "string", minLength: 1 }
  },
  required: ["firstname", "lastname"],
  additionalProperties: false
};

const validateName = ajv.compile(nameSchema);

module.exports = {
  nameSchema,
  validateName,
  ajv
};
