class Update {
  public async updateOperation<T>(
    key: string,
    value: T,
    updatePayload: object,
    model: any
  ) {
    const updateResult = await model.updateOne(
      {
        [`${key}`]: value,
      },
      {
        ...updatePayload,
      },
      { $new: true }
    );

    return updateResult;
  }

  public async updateOperationBasedArray<T, K>(
    key: string,
    value: T,
    keyArray: string,
    valueArray: K,
    model: any
  ) {
    const updateResult = await model.updateOne(
      {
        [key]: value,
      },
      {
        $push: {
          [keyArray]: valueArray,
        },
      }
    );

    return updateResult;
  }
  public async updateOperationusingFindone<T>(
    key:string,
    value:T,
    updatedPayload:object,
    model:any
  ){
    const updatedResult= await model.findOneAndUpdate(
      {
     [`${key}`]:value,
      },
      
      {...updatedPayload},
      {new:true},
      {returnDocument:"after"}

    )
    return updatedResult
  }
}

const getUpdateInstance = (): Update => {
  return new Update();
};

export default getUpdateInstance;
