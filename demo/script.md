# Script

## First example

- Open the editor and create a `workshop-demo` directory and create a file called `name.json`
- Then create another file called `name.schema.json`
- Add a comment with the structure of our original json {firstName, lastName}
- Open schema file and create an object to begin schema creation
- Add the following schema and explain it
  
  ```json
  {
    "type": "object",
    "properties": {
        "firstname": {
            "type": "string"
        },
        "lastname": {
            "type": "string"
        }
    }
  }
  ```

- Now create a json object in the `name.json` file and add our {firstName, lastName}
- Then connect both schema file with json file with `$schema` key
- Show that nothing is happening and why it's not happening?
  - Tell them that IDE is actually validating already but it's a valid json based on schema
- Add the required properties in schema and show the failing
- Later add description for each property and show how it's showing up
- Also show autocomplete in VSCode works
- Change the value type and show the error
- Now add age property and add string value in json file to show the error
- Add a validator with minimum setting and show the error in the IDE, hint: `minimum: 18`

## Advance example

- Add a new property in schema for user's hobbies

```json
 "hobbies": 
{
    "type": "array",
    "items": {
        "type": "string"
    },
    "minItems": 1
}
```

- Since it's a optional property, current JSON is still valid
- Now try to add hobbies as an empty array and show that it fails
- Finally add one item in the hobbies array to satisfy the validator
- Now actually create an empty string in an array and show that it works
- Then add rule that items in the hobbies array should have at least 3 character length using `minLength: 3`.

## Add email validation using $ref

- You can also use other schemas within your schema
- Here is the email schema and I can just reference it with `$ref` keyword in my own schema. Hint use `email.schema.json` as value for ref.
- Now we have to provide an actual email within our original json object

## Web example

- Run the `podman compose up` in the `demo-project` and show them the same example but in Web App context
- Send a post request in the Postman or within VSCode to the running API and show how it fails
- Show the code where this is configured

## Show package and tsconfig examples
