import { User } from "@prismaGenerated/prisma";
import { prismaClient } from "@src/core/database";
import { comparePassword } from "@src/utils";

const login = async (username: string, password: string): Promise<Pick<User, "id" | "email" | "password"> | string> => {
  try {
    const user = await prismaClient.user.findFirstOrThrow({
      select: { id: true, email: true, password: true },
      where: {
        email: username,
      },
    });

    const match = await comparePassword(password, user.password);

    if (!match) return "Password does not match";

    return user;
  } catch (e) {
    console.log(e);

    return "User does not exist";
  }
};

export { login };
