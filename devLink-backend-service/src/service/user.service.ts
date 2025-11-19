import { StatusCodes } from "http-status-codes";
import userModel from "../database/mongodb/entities/user.model";
import userProfileModel from "../database/mongodb/entities/userProfile.model";
import getMongoCrud from "../database/mongodb/operations/base";
import { DatabaseException } from "../exceptions";
import { IAPIResponse } from "../interface/api.interface";
import { IJWTPayload } from "../interface/jwt.interface";
import { excludeObjectKey } from "../uitls/common.utils";

async function getUserService(
  userPayload: Partial<IJWTPayload>
): Promise<IAPIResponse> {
  const mongoInstance = getMongoCrud();
  const selectQuery = await mongoInstance.getSelect();

  const { userId, userProfileId } = userPayload;

  const allDBResult = await Promise.allSettled([
    selectQuery.findQuery("_id", userId, userModel),
    selectQuery.findQuery("_id", userProfileId, userProfileModel),
  ]);

  const isValidDBRejectedResult =
    Array.isArray(allDBResult) &&
    allDBResult.filter((item) => item.status !== "fulfilled");

  if (
    Array.isArray(isValidDBRejectedResult) &&
    isValidDBRejectedResult.length > 0
  ) {
    throw new DatabaseException(
      StatusCodes.BAD_REQUEST,
      `There is an Overhead in the Database Operations`
    );
  }

  const newPayload = {} as any;

  for (const data of allDBResult as any) {
    const isValidStatusPromise = data?.status;
    if (isValidStatusPromise.includes("fulfilled")) {
      const promiseValue = data?.value._doc;
      for (const [key, value] of Object.entries(promiseValue)) {
        if (!Object.keys(newPayload).includes(key)) {
          newPayload[key] = value;
        }
      }
    }
  }

  return {
    data: excludeObjectKey(newPayload, [
      "password",
      "passHashKey",
      "passIv",
      "name",
      "primaryEmail",
      "userId",
      "userProfileId",
      "__v",
      "_id",
      "createdAt",
      "updatedAt",
    ]),
    message: "User Fetches SuccessFully",
  };
}

export { getUserService };
