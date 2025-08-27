import buildServer from "./server";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const PORT = process.env.PORT as string;
const HOST = process.env.HOST as string;

const main = async () => {
  const app = await buildServer();

  try {
    await app.listen({
      port: +PORT,
      host: HOST,
    });
  } catch (e) {
    console.log(e);
    process.exit(1);
  }
};

main();
