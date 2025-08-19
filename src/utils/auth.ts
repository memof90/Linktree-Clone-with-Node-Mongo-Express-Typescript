import bcrypt from "bcrypt";

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
};

export const checkPassword = async (enteredPassword: string, hash: string) => {
  const result = await bcrypt.compare(enteredPassword, hash);
  return result;
};
