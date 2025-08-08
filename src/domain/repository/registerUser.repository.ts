import { IUser } from "../../data/mongo";

export abstract class RegisterUserRespository {
  abstract save(userDto: IUser): Promise<IUser>;
  abstract findByEmail(email: string): Promise<IUser | null>;
  abstract findByHandle(handle: string): Promise<IUser | null>;
}
