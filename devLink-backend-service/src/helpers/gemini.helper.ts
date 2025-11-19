import devLogger from "../libs/logger.libs";
import { UnkownAny } from "../types/types";
import { getEnvValue } from "../uitls/env.utils";
import { GoogleGenerativeAI } from "@google/generative-ai";

class GeminiHelper {
  private geminiAI: GoogleGenerativeAI | null = null;
  private geminiApiKey: string = getEnvValue("GEMINI_API_KEY");

  constructor() {}

  private async initliazeGenerativeModel() {
    if (!this.geminiAI) {
      this.geminiAI = new GoogleGenerativeAI(this.geminiApiKey);
    }
  }

  private async getModel(geminiAI: GoogleGenerativeAI) {
    return geminiAI.getGenerativeModel({
      model: getEnvValue("MODEL_NAME"),
    });
  }

  public async openModel(): Promise<GoogleGenerativeAI> {
    devLogger.info(`Opening the Generative AI Model`);
    return new Promise(async (resolve, reject) => {
      await this.initliazeGenerativeModel();
      if (this.geminiAI) {
        resolve(this.geminiAI);
      }
    });
  }

  public async generateResponse(geminiAI: GoogleGenerativeAI, prompt: string) {
    let retryCount = 3;
    let retryStatus = true;

    while (retryCount > 0 && retryStatus) {
      try {
        const model = await this.getModel(geminiAI);
        const aiResponse = await model.generateContent(prompt);
        return aiResponse.response.text();
      } catch (err: UnkownAny) {
        devLogger.error(`Error Generating the Response From the Generative AI ${err}`);

        devLogger.info(`Retrying the Count : ${retryCount}`);

        const isMaximumExceeded = retryCount.toString().startsWith("0");
        if (isMaximumExceeded) {
          devLogger.info(`Maximum Generative AI Request Has been Exceeded`);
          return null;
        }

        retryCount = retryCount - 1;
        continue;
      }
    }
  }

  public async closeModel() {
    devLogger.info(`Closing the Generative AI Model`);
    return new Promise((resolve, reject) => {
      if (this.geminiAI) {
        this.geminiAI = null;
        resolve(true);
      }
      resolve(true);
    });
  }
}

const getGeminiInstances = (): GeminiHelper => {
  return new GeminiHelper();
};

export default getGeminiInstances;
