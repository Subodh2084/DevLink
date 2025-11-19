import { Response } from "express";
import StatusCode from "http-status-codes";

class APIHelper {
  sendGenericResponse<Type>(
    res: Response,
    data: Type,
    message: string,
    statusCode = StatusCode.ACCEPTED
  ) {
    return res.status(statusCode).json({
      message,
      data,
      statusCode,
      error: false,
    });
  }

  sendErrorGenericResponse<Type>(
    res: Response,
    data: Type,
    statusCode = StatusCode.INTERNAL_SERVER_ERROR
  ) {
    return res.status(statusCode).json({
      data,
      statusCode,
      error: true,
    });
  }
}

const getAPIHelperInstances = (): APIHelper => {
  return new APIHelper();
};

export default getAPIHelperInstances;
