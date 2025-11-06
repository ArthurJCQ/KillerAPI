interface RequestErrorParams {
  errorCode: string;
  message: string;
}

export class RequestError extends Error {
  readonly errorCode: string;

  constructor({ errorCode, message }: RequestErrorParams) {
    super(message);

    this.errorCode = errorCode;
  }
}
