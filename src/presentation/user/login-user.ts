import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { LoginUserRepository } from "../../domain/repository/loginUser.repository";
import { LoginUserEntity } from "../../domain/entities/loginUser.entity";
import { UserLogin } from "../../domain/use-cases/user/user-login";
import { IUser } from "../../data/mongo";
import { ResgisterUserEntity } from "../../domain/entities/registerUser.entity";

export const loginUser = (loginUserRespository: LoginUserRepository) => {
  return async (req: Request, res: Response): Promise<void> => {
    //Express Validation
    let errors = validationResult(req);

    if (!errors.isEmpty()) {
      res.status(400).json({
        errors: errors.array(),
      });
    }

    const registerUserData = LoginUserEntity.fromObject(req.body);

    if (!registerUserData) {
      // If the entity creation failed (due to invalid input), send a 400 Bad Request.
      // This is crucial for user experience and API clarity.
      res.status(400).json({
        message:
          "Invalid registration data provided. Please check name, email, and password format/length.",
      });
      return;
    }

    try {
      const userRegisterUseCase = new UserLogin(loginUserRespository);

       const newUser = await userRegisterUseCase.execute(registerUserData as IUser);

       res.status(201).json({
        message: "User Autenticated",
        user: {
          email: newUser.email,
        },
      });

    } catch (error: any) {
      console.error(
        `[UserLoginController] Error during account creation: ${error.message}`
      );

      if (error.message.includes("User not exist.")) {
         res.status(409).json({ message: error.message });
        return;
      }

        if (error.message.includes("Wrong password!.")) {
         res.status(401).json({ message: error.message });
        return;
      }

      // Translate specific domain errors to appropriate HTTP status codes.
      if (
        error.message.includes("already exists") ||
        error.message.includes("available")
      ) {
        // If the user already exists, send a 409 Conflict.
        res.status(409).json({ message: error.message });
        return;
      }
      // For any other unexpected errors from the Use Case or lower layers, send a 500 Internal Server Error.
      res.status(500).json({
        message: "An unexpected error occurred during user registration.",
      });
    }
  };
};
