
export enum Role {
  USER = 'user',
  AI = 'model',
}

export interface IMessage {
  role: Role;
  content: string;
}
