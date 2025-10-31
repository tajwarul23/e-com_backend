import express from "express";
import mongoose from "mongoose";
import userRouter from "./Routes/user.routes.js";
const app = express();
const port = 3000;

//middlewares
app.use(express.json({ limit: "16kb" }));

//db connection
try {
  mongoose
    .connect(
      "mongodb+srv://tajc12160_db_user:nUcQxx2DNVW26qtV@cluster0.gnaqdwt.mongodb.net/",
      { dbName: "wdm_e_commerce" }
    )
    .then(() => console.log(`✅ MongoDB connected Successfully`));
} catch (error) {
  console.log("❌MongoDB connection error =>", error);
}

//home testing route
app.get("/", (req, res) => {
  res.json({ message: "this is home route" });
});

//user routers
app.use("/api/user", userRouter);

//listening
app.listen(port, () => {
  console.log(`Server is listening to ${port}`);
});
