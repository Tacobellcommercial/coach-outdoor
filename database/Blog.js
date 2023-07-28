const mongoose = require("mongoose");

const blogSchema = mongoose.Schema({
  title: String,
  category: String,
  date: String,
  blogPicture: String,
  htmlContent: String,
  userId: String,
  firstName: String,
  lastName: String,
  altPicture: String,
  minutes: String,
  metaDescription: String,
  tagTable: []
})

const Blog = mongoose.model("Blog", blogSchema);

module.exports = Blog;
