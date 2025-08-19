import { IUser, IUserCredentials, User } from "../../data/mongo";
import { LoginUserDatasources } from "../../domain/datasourcers/loginUser.datasource";
import { RegisterUserDataSources } from "../../domain/datasourcers/registerUser.datasource";

export class MongoUserDatasources
  implements RegisterUserDataSources, LoginUserDatasources
{

  // MARK: - Create User

  async createUser(userData: IUser): Promise<IUser> {
    try {
      const newUser = new User(userData);
      await newUser.save();
      return newUser.toObject();
    } catch (error) {
      console.error("Error saving user to MongoDB:", error);
      if (error.code === 11000) {
        // MongoDB duplicate key error code
        throw new Error("A user with this email already exists.");
      }
      throw new Error(`Failed to create user in database: ${error.message}`);
    }
  }

  // MARK: - Find User by Email

  async findUserByEmail(email: string): Promise<IUser | null> {
    try {
      const user = await User.findOne({ email }).lean(); // .lean() for plain JS object
      return user || null;
    } catch (error: any) {
      console.error("MongoDB Error - findUserByEmail:", error);
      throw new Error(
        `Failed to find user by email in database: ${error.message}`
      );
    }
  }

  // MARK: - Find User by Handle

  async findUserByHanlde(handle: string): Promise<IUser | null> {
    try {
      const handleUser = await User.findOne({ handle }).lean();
      return handleUser || null;
    } catch (error: any) {
      console.error("MongoDB Error - findUserByHandle:", error);
      throw new Error(
        `Failed to find user by handle in database: ${error.message}`
      );
    }
  }
}
