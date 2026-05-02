const User = require("../models/User");

// Register User
const registerUser = async (req, res) => {
  try {
    console.log("🔥 CONTROLLER HIT");

    const { name, email, password, city, gender, hobbies, address } = req.body;

    const newUser = new User({
      name,
      email,
      password,
      city,
      gender,
      hobbies: hobbies ? hobbies.split(",") : [],
      address,
      image: req.file ? req.file.filename : ""
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      data: newUser
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      data: users
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        image: req.file ? req.file.filename : undefined
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: updatedUser
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
// Delete User

const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "User Deleted"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerUser,
  getUsers,
  updateUser,
  deleteUser
};