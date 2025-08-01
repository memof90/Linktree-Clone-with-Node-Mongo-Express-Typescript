import { IUser, User } from "../../../data/mongo";
import { hashPassword } from "../../../utils/auth";
import { ResgisterUserEntity } from "../../entities/registerUser.entity";
import { RegisterUserRespository } from "../../repository/registerUser.repository";

interface CreateAccountUseCase {
  execute(data: IUser): Promise<IUser>;
}

export class UserRegister implements CreateAccountUseCase {
  constructor(
    private readonly registerUserRespository: RegisterUserRespository
  ) {}

  public async execute(data: IUser): Promise<IUser> {
    const { name, email, password: plainPassword } = data;

    const existingUser = await this.registerUserRespository.findByEmail(email)
    if (existingUser) {
      // Throw a specific error that the controller can catch and translate to HTTP status
      throw new Error('User with this email already exists.');
    }

    const hashed = await hashPassword(plainPassword);

    const userTosave: IUser = {
      name: name,
      email: email,
      password: hashed,
    };

    const newUser = await this.registerUserRespository.save(userTosave);
    return newUser;
  }
}
