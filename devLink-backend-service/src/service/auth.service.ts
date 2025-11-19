import { StatusCodes } from "http-status-codes";
import userModel from "../database/mongodb/entities/user.model";
import getMongoCrud from "../database/mongodb/operations/base";
import { DatabaseException } from "../exceptions";
import { IAPIResponse } from "../interface/api.interface";
import { ILogin, ISignUP } from "../interface/auth.interface";
import getCryptoInstances from "../helpers/crypto.helper";
import {
  excludeObjectKey,
  getObjectValue,
  strictCompareString,
} from "../uitls/common.utils";
import userProfileModel from "../database/mongodb/entities/userProfile.model";
import devLogger from "../libs/logger.libs";
import { IUserSchema } from "../interface/database.interface";
import getJSONWebTokenInstance from "../helpers/jsonwebtoken.helper";
import { IJWTPayload } from "../interface/jwt.interface";
import tokenModel from "../database/mongodb/entities/token.model";

async function signUpService(payload: Partial<ISignUP>): Promise<IAPIResponse> {
  const mongoInstance = getMongoCrud();
  const cryptoInstance = getCryptoInstances();
  const selectQuery = await mongoInstance.getSelect();
  const createQuery = await mongoInstance.getCreate();
  const updateQuery = await mongoInstance.getUpdate();
  const { username, email, password } = payload;

  const isExistsArray = await Promise.allSettled([
    selectQuery.findQuery("username", username, userModel),
    selectQuery.findQuery("email", email, userModel),
  ]);

  
  const isPromiseExists = isExistsArray.filter(
    (item) => {
      item.status !== "rejected" && item.value
    }
  );

  const isValidExistsArray =
    Array.isArray(isPromiseExists) && isPromiseExists.length > 0;

  if (isValidExistsArray) {
    switch (true) {
      case isPromiseExists.length.toString().startsWith("1"): {
        const usernameExists = isPromiseExists[0] as any;
        throw new DatabaseException(
          StatusCodes.BAD_REQUEST,
          `The Username : ${usernameExists.value.username} Already Exists, Please Try Another Username`
        );
      }
      case isPromiseExists.length.toString().startsWith("2"): {
        const emailExists = isPromiseExists[1] as any;
        throw new DatabaseException(
          StatusCodes.BAD_REQUEST,
          `The Email : ${emailExists.value.email} Already Exists, Please Try Another Email`
        );
      }
    }
  }

  const { encryptedData, iv, key } = cryptoInstance.encryptKeys(
    password as string
  );

  const payloadDB = {
    username,
    email,
    password: encryptedData,
    passHashKey: key,
    passIv: iv,
  };

  const saveResult = await createQuery.createOperation(payloadDB, userModel);

  if (saveResult) {
    const userProfilePayload = {
      primaryEmail: email,
      name: email?.split("@")[0],
      userId: saveResult._id,
    };

    const profileResult = await createQuery.createOperation(
      userProfilePayload,
      userProfileModel
    );
    const isUserProfileIdExists =
      "userProfileId" in saveResult && saveResult["userProfileId"];
    if (!isUserProfileIdExists) {
      const updatePayload = {
        userProfileId: profileResult._id,
      };
      await updateQuery.updateOperation(
        "_id",
        saveResult._id,
        updatePayload,
        userModel
      );
    }
  }

  return {
    data: excludeObjectKey(payloadDB, ["password", "passHashKey", "passIv"]),
    message: "The User Has Sign Up SuccessFully",
  };
}

async function loginService(payload: Partial<ILogin>): Promise<IAPIResponse> {
  const mongoInstance = getMongoCrud();
  const cryptoInstance = getCryptoInstances();
  const jsonWebTokenInstance = getJSONWebTokenInstance();
  const selectQuery = await mongoInstance.getSelect();

  let isValidExists = false;
  let databasePayload = [];

  const { name, password } = payload;

  const result = await selectQuery.findQuery("username", name, userModel);
  if (!result) {
    devLogger.info(`Name ${name} Does not Found on username in the Database`);
    const emailResult = await selectQuery.findQuery("email", name, userModel);
    if (!emailResult) {
      devLogger.info(
        `Email ${name} Does not Found on username in the Database`
      );
    } else {
      databasePayload.push(emailResult);
      isValidExists = true;
    }
  } else {
    databasePayload.push(result);
    isValidExists = true;
  }

  if (!isValidExists) {
    throw new DatabaseException(
      StatusCodes.BAD_REQUEST,
      `The ${name} Does not Exists on the Database, Please Enter the Correct Email or Username`
    );
  }

  const dbPayload =
    Array.isArray(databasePayload) && databasePayload.length > 0
      ? databasePayload.pop()
      : ({} as IUserSchema);

  const { password: dbPassword, passHashKey, passIv } = dbPayload;

  const deencryptedText = cryptoInstance.decryptKeys(
    dbPassword,
    passIv,
    passHashKey
  );

  if (
    !strictCompareString(
      password as string,
      deencryptedText as unknown as string
    )
  ) {
    throw new DatabaseException(
      StatusCodes.UNAUTHORIZED,
      `The Password you have Entered Does not Exists on the Database`
    );
  }

  const userProfileResult = await selectQuery.findQuery(
    "_id",
    dbPayload.userProfileId,
    userProfileModel
  );

  const jsonWebTokenPayload = {
    role: userProfileResult.role,
    name: dbPayload.username,
    userId: dbPayload._id,
    userProfileId: userProfileResult._id,
  };

  const [accessToken, refreshToken] = await Promise.all([
    jsonWebTokenInstance.createAccessToken(jsonWebTokenPayload),
    jsonWebTokenInstance.createRefreshToken(jsonWebTokenPayload),
  ]);

  return {
    data: {
      accessToken,
      refreshToken,
    },
    message: `${name} Has Successfully Logged In`,
  };
}

async function logoutService(
  token: string,
  userContent: Partial<IJWTPayload>
): Promise<IAPIResponse> {
  const mongoInstance = getMongoCrud();
  const cryptoInstance = getCryptoInstances();
  const selectQuery = await mongoInstance.getSelect();
  const createQuery = await mongoInstance.getCreate();

  let encryptData: string;

  const encryptPayload = cryptoInstance.encryptKeys(token);

  encryptData = encryptPayload["encryptedData"];

  const isTokenExists = await selectQuery.findQuery(
    "token",
    encryptData,
    tokenModel
  );

  if (isTokenExists) {
    devLogger.info(`The Token Already Exists, Recreating the Token Again....`);
    const encryptPayload = cryptoInstance.encryptKeys(token);
    encryptData = encryptPayload["encryptedData"];
  }

  devLogger.info(`The Token Has been Created Successfully`);

  const dbPayload = Object.preventExtensions({
    token: encryptData,
    name: getObjectValue(userContent, "name"),
  });

  const saveTokenPayload = await createQuery.createOperation(
    dbPayload,
    tokenModel
  );

  return {
    data: saveTokenPayload,
    message: "The User Has Logged Out Successfully",
  };
}

export { signUpService, loginService, logoutService };
