import Sentiment from "sentiment";

class SentimentCommentAnalysis {
  private sentimentInstance: Sentiment;

  constructor() {
    this.sentimentInstance = this.initalizeSentiment();
  }

  private initalizeSentiment(): Sentiment {
    return new Sentiment();
  }

  public async sentimentAnalyzeComment(comment: string) : Promise<Sentiment.AnalysisResult> {
    const sentimentResponse = this.sentimentInstance.analyze(comment);
    return sentimentResponse;
  }
}

const getSentimentAnalyze = (): SentimentCommentAnalysis => {
  return new SentimentCommentAnalysis();
};

export default getSentimentAnalyze;
