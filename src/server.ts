import express from "express";
import router from "./router";
import colors from 'colors';

export class Server {
  public static Start() {
    console.log( colors.magenta.bold("Server started..."));

    const app = express();
    
    const port = process.env.PORT || 4000;
    app.listen(port, () => {
      console.log(colors.blue.bold(`Server is running on http://localhost:${port}`));
    });

    // reading data to form
    app.use(express.json());

    app.use("/", router);
  }
}
