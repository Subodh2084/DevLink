interface ITags {
  tagsName?: string;
}

interface ICode {
  sample?: string;
  language?: string;
}

interface IPostPayload {
  name: string;
  title: string;
  body: string;
  tags?: Array<ITags>;
  code?: ICode;
}

export { IPostPayload, ICode, ITags };
