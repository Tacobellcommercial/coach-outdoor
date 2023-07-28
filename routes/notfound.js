const express = require("express");
const router = express.Router();

const Blog = require("../database/Blog.js");


router.get("*", async (req, res)=>{
  const metaDetails = {title: "Not found!", description: "The page you're looking for on Coach Outdoor is not found."}

  let recommendedBlogsArray = await Blog.find({});
  recommendedBlogsArray = recommendedBlogsArray.slice(0, 6);

  res.render("NotFound", {metaDetails: metaDetails, recommendedBlogs: recommendedBlogsArray});
})

module.exports = router;
