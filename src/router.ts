import { Router } from "express";
import { UserRegisterRepositoryImpl } from "./infraestructure/repository/user/user-register.repository.Impl";
import { MongoUserDatasources } from "./infraestructure/datasources/mongo-user.datasources";
import { body } from "express-validator";
import { createAccount } from "./presentation/user/register-user";
import { UserLoginRepositoryImpl } from "./infraestructure/repository/user/user-login.repository.Impl";
import { loginUser } from "./presentation/user/login-user";
import { handleInputErrors } from "./middleware/validation";

const mongoUserDatasources = new MongoUserDatasources();

const mongoRegisterUserRepository = new UserRegisterRepositoryImpl(
  mongoUserDatasources
);

const mongoLoginUserRespository = new UserLoginRepositoryImpl(
  mongoUserDatasources
);

const router = Router();

// Auth and register
router.post(
  "/auth/register",
  body("handle").notEmpty().withMessage("The field handle can not be empty."),
  body("name").notEmpty().withMessage("The field name can not be empty."),
  body("email").isEmail().withMessage("The field email is not valid."),
  body("password")
    .isLength({ min: 8 })
    .withMessage(
      "The field password can not be empty and you can matches min 8 characters."
    ),
  handleInputErrors,
  createAccount(mongoRegisterUserRepository)
);

router.post(
  "/auth/login",
  body("email")
    .isEmail()
    .withMessage("The field email is not valid."),
  body("password")
    .notEmpty()
    .withMessage(
      "The field password must be Mandatory."
    ),
  handleInputErrors,
  loginUser(mongoLoginUserRespository)
);

export default router;
