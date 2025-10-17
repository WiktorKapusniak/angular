function validateObject<T extends Record<string, any>>(obj: T, schema: { [key: string]: string }): boolean {
  const objKeys = Object.keys(obj).sort();
  const schemaKeys = Object.keys(schema).sort();

  if (objKeys.length !== schemaKeys.length) {
    return false;
  }

  for (let i = 0; i < objKeys.length; i++) {
    if (objKeys[i] !== schemaKeys[i]) {
      return false;
    }
  }

  for (let i = 0; i < objKeys.length; i++) {
    const objKey = objKeys[i];
    if (typeof obj[objKey] !== schema[objKey]) {
      return false;
    }
  }
  return true;
}

const obj = {
  surname: "jasiu",
  name: "dupa",
  age: 20,
};
const schema = {
  name: "string",
  surname: "string",
  age: "number",
};
console.log(validateObject(obj, schema));
