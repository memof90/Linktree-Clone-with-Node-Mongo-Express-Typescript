import { IUser } from "../../data/mongo";

export abstract class RegisterUserDataSources {
     abstract createUser(userData: IUser): Promise<IUser>;
     abstract findUserByEmail(email: string): Promise<IUser | null>;
}