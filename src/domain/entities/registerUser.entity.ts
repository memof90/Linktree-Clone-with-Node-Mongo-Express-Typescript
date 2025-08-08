import { IUser } from "../../data/mongo";

export class ResgisterUserEntity {
  public handle: string;
  public name: string;
  public email: string;
  public password: string;

  constructor(options: IUser) {
    const { handle, name, email, password } = options;
    this.handle = handle;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static fromJson = (json: string): IUser => {
    const { handle, name, email, password } = JSON.parse(json);
    const user = new ResgisterUserEntity({
      handle: handle,
      name: name,
      email: email,
      password: password,
    });
    return user;
  };

  static fromObject = (object: { [key: string]: any }): IUser => {
    const { handle, name, email, password } = object;
    const user = new ResgisterUserEntity({
      handle: handle,
      name: name,
      email: email,
      password: password,
    });
    return user;
  };
}
