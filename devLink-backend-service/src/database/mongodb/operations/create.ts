class Create {
  public async createOperation(payload: object, model: any) {
    const insertResult = await model.create({
      ...payload,
    });
    return insertResult;
  }
}

const getCreateInstance = () => {
  return new Create();
};

export default getCreateInstance;
