import userModel from "../entities/user.model";

class Delete {
  public async deleteOperation(
    key: string,
    value: string,
    payload: object,
    model: any
  ) {
    const result = await model.updateOne(
      {
        [`${key}`]: value,
      },
      {
        ...payload,
      },
      { $new: true }
    );

    return result;
  }
}

const getDeleteInstance = (): Delete => {
  return new Delete();
};

export default getDeleteInstance;
