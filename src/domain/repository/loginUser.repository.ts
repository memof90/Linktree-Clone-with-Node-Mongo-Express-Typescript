import { IUser } from "../../data/mongo";

export abstract class LoginUserRepository {
  abstract findByEmail(email: string): Promise<IUser | null>;
}
