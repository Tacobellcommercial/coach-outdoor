const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  profilePicture: String,
  description: String,
  firstName: String,
  lastName: String,
  blogPosts: []
})

const User = mongoose.model("User", userSchema);

module.exports = User;
