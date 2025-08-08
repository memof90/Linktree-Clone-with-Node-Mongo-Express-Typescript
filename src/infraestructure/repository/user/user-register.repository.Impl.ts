import { IUser } from "../../../data/mongo";
import { RegisterUserDataSources } from "../../../domain/datasourcers/registerUser.datasource";
import { RegisterUserRespository } from "../../../domain/repository/registerUser.repository";

export class UserRegisterRepositoryImpl implements RegisterUserRespository {
  constructor(
    private readonly registerUserDataSources: RegisterUserDataSources
  ) {}

  save(userDto: IUser): Promise<IUser> {
    return this.registerUserDataSources.createUser(userDto);
  }

  findByEmail(email: string): Promise<IUser | null> {
    return this.registerUserDataSources.findUserByEmail(email);
  }

  findByHandle(handle: string): Promise<IUser | null> {
    return this.registerUserDataSources.findUserByHanlde(handle);
  }
}
