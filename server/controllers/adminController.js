import User from "../models/User.js";


export const getUsers = async (req, res) => {

  try {

    const users = await User.find().select("-password");

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};


export const deleteUser = async (req, res) => {

  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};