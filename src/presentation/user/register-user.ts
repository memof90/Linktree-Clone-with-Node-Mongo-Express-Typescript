import { Request, Response } from "express";
import { ResgisterUserEntity } from "../../domain/entities/registerUser.entity";
import { RegisterUserRespository } from "../../domain/repository/registerUser.repository";
import { UserRegister } from "../../domain/use-cases/user/user-register";
import { validationResult } from "express-validator";

export const createAccount = (
  registerUserRepository: RegisterUserRespository
) => {
  // The returned function is the actual Express middleware that will handle the route.
  return async (req: Request, res: Response): Promise<void> => {

    //Express Validation 
    let errors = validationResult(req)

    if (!errors.isEmpty()) {
        res
        .status(400)
        .json({
          errors: errors.array()
        });
    }
    
    // 1. Extract data from the HTTP request body and validate it using the entity.
    // The RegisterUserEntity.fromObject method will perform basic validation and return null if invalid.
    const registerUserData = ResgisterUserEntity.fromObject(req.body);

    if (!registerUserData) {
      // If the entity creation failed (due to invalid input), send a 400 Bad Request.
      // This is crucial for user experience and API clarity.
      res
        .status(400)
        .json({
          message:
            "Invalid registration data provided. Please check name, email, and password format/length.",
        });
      return;
    }

    try {
      // 2. Instantiate the Use Case, injecting its required dependency (the repository).
      // The Use Case itself is part of the Domain Layer and remains framework-agnostic.
      const userRegisterUseCase = new UserRegister(registerUserRepository);

      // 3. Execute the Use Case, passing the validated domain-level input DTO.
      // The Use Case will handle hashing the password, checking for duplicates, and saving via the repository.
      const newUser = await userRegisterUseCase.execute(registerUserData);

      // 4. Send a success HTTP response (201 Created).
      // Only return necessary information, avoiding sensitive data like the hashed password.
      res.status(201).json({
        message: "User registered successfully",
        user: {
          handle: newUser.handle,
          name: newUser.name,
          email: newUser.email,
        },
      });
    } catch (error: any) {
      // Use 'any' for the error type, or define custom error classes for better type safety
      // 5. Handle errors from the Use Case.
      // Log the error for debugging purposes.
      console.error(
        `[UserRegisterController] Error during account creation: ${error.message}`
      );

      // Translate specific domain errors to appropriate HTTP status codes.
      if (error.message.includes("already exists") || error.message.includes("available")) {
        // If the user already exists, send a 409 Conflict.
        res.status(409).json({ message: error.message });
        return;
      }
      // For any other unexpected errors from the Use Case or lower layers, send a 500 Internal Server Error.
      res
        .status(500)
        .json({
          message: "An unexpected error occurred during user registration.",
        });
    }
  };
};
