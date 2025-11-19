import getGeminiInstances from "./gemini.helper";
import { generateLanguagePrompt } from "../constant/prompt.constant";

class LanguageHelper {
  public geminiHelper;
  constructor() {
    this.geminiHelper = getGeminiInstances();
  }

  public async identifyProgrammingLanguage(body: string) {
    const openModel = await this.geminiHelper.openModel();
    const promptResponse = generateLanguagePrompt(body);
    const response = await this.geminiHelper.generateResponse(
      openModel,
      promptResponse
    );
    const closeModel = await this.geminiHelper.closeModel();
    return response;
  }
}

const getLanguageInstances = (): LanguageHelper => {
  return new LanguageHelper();
};

export default getLanguageInstances;
