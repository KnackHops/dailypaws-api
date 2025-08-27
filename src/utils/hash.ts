import { compare, hash } from "bcrypt";

const hashPassword = (password: string) => {
  const saltOrRounds = 10;

  return hash(password, saltOrRounds);
};

const comparePassword = (password: string, hash: string) => {
  return compare(password, hash);
};

export { hashPassword, comparePassword };
