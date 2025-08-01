import { IUser } from "../../data/mongo";

export class ResgisterUserEntity {
  public name: string;
  public email: string;
  public password: string;

  constructor(options: IUser) {
    const { name, email, password } = options;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static fromJson = (json: string): IUser => {
    const { name, email, password } = JSON.parse(json);
    const user = new ResgisterUserEntity({
      name: name,
      email: email,
      password: password,
    });
    return user;
  };

  static fromObject = (object: { [key: string]: any }): IUser => {
    const { name, email, password } = object;
    const user = new ResgisterUserEntity({
      name: name,
      email: email,
      password: password,
    });
    return user;
  };
}
