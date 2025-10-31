import jwt from "jsonwebtoken";

import { User } from "../Models/user.models.js";
import bcrypt from "bcryptjs";

//user register
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });

    if (user) {
      return res.json({ message: "User Already registered", success: false });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({ name, email, password: hashedPassword });

    res.json({
      message: "User Registered Successfully",
      success: true,
      user: user,
    });
  } catch (error) {
    console.log("error =>", error);

    res.json({
      message: "Error in register user",
      error: error,
      success: false,
    });
  }
};


//user login
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "User Not Found", success: false });
    }
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.json({ message: "Invalid Credentials", success: false });
    }

    const token = jwt.sign(
      { userID: user._id },
      "d4cf22f283a77843e03d27dfaf63b8e926c809440cdb97cf86bbfd673fa4dddb274146859af93ae9cd2aa33a14309a8d6b64e48949f95daa087ec83691997fe3",
      { expiresIn: "1d" }
    );
    res.json({ message: `Welcome ${user.name}`, success: true, token: token });
  } catch (error) {
    res.json(error.message);
    console.log(error.message);
  }
};

//get all user
export const users = async(req, res) =>{
    try {
        let users = (await User.find()).toSorted({createdAt});
        res.json({users:users})
    } catch (error) {
        res.json(error.message);
        console.log(error.message );
           
    }
}

