import { IUser } from "../../../data/mongo";
import { LoginUserDatasources } from "../../../domain/datasourcers/loginUser.datasource";
import { LoginUserRepository } from "../../../domain/repository/loginUser.repository";

export class UserLoginRepositoryImpl implements LoginUserRepository {

    constructor(
        private readonly loginUserDatasources: LoginUserDatasources
    ) {}

    findByEmail(email: string): Promise<IUser | null> {
        return this.loginUserDatasources.findUserByEmail(email);
    }
}