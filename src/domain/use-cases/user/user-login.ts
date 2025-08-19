import { IUser } from "../../../data/mongo";
import { checkPassword } from "../../../utils/auth";
import { LoginUserRepository } from "../../repository/loginUser.repository";
import { RegisterUserRespository } from "../../repository/registerUser.repository";

interface LoginAccountUseCase {
  execute(data: IUser): Promise<IUser>;
}

export class UserLogin implements LoginAccountUseCase {
  constructor(
    private readonly loginUserRespository: LoginUserRepository
  ) {}

  public async execute(data: IUser): Promise<IUser> {
    const { handle, name, email, password: plainPassword } = data;

    const existingUser = await this.loginUserRespository.findByEmail(email);

    
    if (!existingUser) {
      // Throw a specific error that the controller can catch and translate to HTTP status
      throw new Error("User not exist.");
    }

   const isPasswordCorrect = await checkPassword(plainPassword, existingUser.password)


     if (!isPasswordCorrect) {
      // Throw a specific error that the controller can catch and translate to HTTP status
      throw new Error("Wrong password!.");
    }

     const userTosave: IUser = {
      handle: handle,
      name: name,
      email: email,
      password: plainPassword,
    };

    return userTosave
  }
}
