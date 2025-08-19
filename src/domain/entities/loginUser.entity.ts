import { IUser, IUserCredentials } from "../../data/mongo";


export class LoginUserEntity {
    public email: string;
    public password: string;

    constructor(options: IUserCredentials) {
        const {email, password} = options;
        this.email = email;
        this.password = password;
    }

static fromJson = (json: string): IUserCredentials => {
    const { email, password } = JSON.parse(json);
    const user = new LoginUserEntity({
        email: email,
        password: password
    })
    return user;
  };

  static fromObject = (object: { [key: string]: any }): IUserCredentials => {
    const { email, password } = object;
    const user = new LoginUserEntity({
      email: email,
      password: password,
    });
    return user;
  };
}