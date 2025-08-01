import {Router} from 'express';
import { User } from './data/mongo';
import { UserRegisterRepositoryImpl } from './infraestructure/repository/user/user-register.repository.Impl';
import { MongoUserDatasources } from './infraestructure/datasources/mongo-user.datasources';
import { UserRegister } from './domain/use-cases/user/user-register';
import { createAccount } from './presentation/user/register-user';

const mongoUserDatasources = new MongoUserDatasources();

const mongoRegisterUserRepository = new UserRegisterRepositoryImpl(mongoUserDatasources);


const router = Router();

// Auth and register 
router.post("/auth/register", createAccount(mongoRegisterUserRepository));

export default router;

const createAccountTwo = async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("User created successfull !");
};