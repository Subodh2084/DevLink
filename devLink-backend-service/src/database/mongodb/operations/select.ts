import mongoose from "mongoose";
import userModel from "../entities/user.model";

class Select {
  public async findQuery<T>(key: string, value: T, model: any) {
    const result = await model.findOne({
      [`${key}`]: value,
    });
    return result;
  }

  public async findAll(model: any, ...populateKeys: Array<string>) {
    const allResult = await model.find({}).populate(populateKeys);
    return allResult;
  }

  public async findAllById(
    model: any,
    id: string,
    ...populateKeys: Array<string>
  ) {
    const allResult = await model.find({ postedBy: id }).populate(populateKeys);
    return allResult;
  }

  public async findBasedOnAndOperator(params: Record<string, any>, model: any) {
    const andConditions = Object.entries(params).map(([key, value]) => ({
      [key]: value,
    }));

    const result = await model.findOne({
      $and: andConditions,
    });

    return result;
  }

  public async findQueryPopulate<T>(key: string, value: T, model: any) {
    const result = await model.findOne({
      [`${key}`]: value,
    });
    return result;
  }

  public async findInQuery(
    key: string,
    value: Array<mongoose.Types.ObjectId>,
    model: any
  ) {
    const result = await model.find({
      [key]: { $in: value },
    });

    return result;
  }
}

const getSelectInstance = (): Select => {
  return new Select();
};

export default getSelectInstance;
