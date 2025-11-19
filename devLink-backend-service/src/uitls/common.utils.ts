const excludeObjectKey = (obj: object, objectKeys: Array<string>) => {
  const newPayload = {} as any;
  for (const [key, value] of Object.entries(obj)) {
    if (objectKeys.includes(key)) {
      continue;
    }
    newPayload[key] = value;
  }
  return newPayload;
};

const mergeTwoObjects = (obj1: object, obj2: object) => {
  return JSON.parse(
    JSON.stringify({
      ...obj1,
      ...obj2,
    })
  );
};

const strictCompareString = (value1: string, value2: string) => {
  return value1.trim().toLowerCase() === value2.trim().toLowerCase();
};

const getObjectValue = (obj: any, key: string) => {
  return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : null;
};

const checkString = (value: string) => {
  return typeof value === "string";
};

export {
  checkString,
  excludeObjectKey,
  mergeTwoObjects,
  strictCompareString,
  getObjectValue,
};
