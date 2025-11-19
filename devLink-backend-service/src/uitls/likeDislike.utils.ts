import devLogger from "../libs/logger.libs";
import { checkString } from "./common.utils";

const mappedStatus = (status: string): "dislike" | "like" | "" => {
  switch (true) {
    case checkString(status) && status.includes("dislike"): {
      devLogger.info("The DisLike Process Started");
      return "dislike";
    }
    case checkString(status) &&
      status.includes("like") &&
      !status.startsWith("dis"): {
      devLogger.info("The Like Process Started");
      return "like";
    }
    default: {
      return "";
    }
  }
};

export { mappedStatus };
