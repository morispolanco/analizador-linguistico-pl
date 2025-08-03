export interface AnalysisResult {
  originalArticleTitle: string;
  publicationDate: string;
  articleSection: string;
  errorType: string;
  errorSentence: string;
  correctedSentence: string;
  briefExplanation: string;
  sourceUrl: string;
}

export interface GroundingSource {
  uri: string;
  title: string;
}
