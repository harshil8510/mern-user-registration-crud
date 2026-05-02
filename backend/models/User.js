const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  city: String,
  gender: String,
  hobbies: [String],
  address: String,
  image: String
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);