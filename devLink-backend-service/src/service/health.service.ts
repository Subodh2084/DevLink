import { IAPIResponse } from "../interface/api.interface";

async function getHealthService(): Promise<IAPIResponse> {
  const payload = {
    message: `The Backend Service of Dev Link is Working`,
    status: true,
    error: false,
    timestamp: new Date().toDateString(),
  };
  return {
    data: payload,
    message: `API Health Status`,
  };
}

export { getHealthService };
