import weather from "./route/weather.js";
import express from "express";

const app = express();
app.use(express.json());
app.use("/check", weather);
//  app.listen(3000, () => {
//   console.log("the server is running");
// });

export default app;
