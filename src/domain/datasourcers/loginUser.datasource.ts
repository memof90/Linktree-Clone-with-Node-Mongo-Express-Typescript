import { IUser } from "../../data/mongo";

export abstract class LoginUserDatasources {
    abstract findUserByEmail(email: string): Promise<IUser | null>;
}