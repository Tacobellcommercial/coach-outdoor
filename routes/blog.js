const express = require("express");
const router = express.Router();

const Blog = require("../database/Blog.js");
const User = require("../database/User.js");

router.get("/blog/:id", async (req, res)=>{

  const arrayOfDocuments = await Blog.find({_id: req.params.id})
  if (arrayOfDocuments.length > 0){


    const blogObject = arrayOfDocuments[0];

    const metaDetails = {title: blogObject.title, description: blogObject.metaDescription}

    const userObject = await User.find({_id: blogObject.userId});
    let userAboutInformation = {description: userObject[0].description, profilePicture: userObject[0].profilePicture}

    const recommendedBlogsArray = await Blog.find({});
    res.render("BlogPage", {metaDetails: metaDetails, blogObject: blogObject, recommendedBlogs: recommendedBlogsArray.slice(0, 6), userAboutInformation});

  }else{
    let recommendedBlogsArray = await Blog.find({});
    recommendedBlogsArray = recommendedBlogsArray.slice(0, 6);
    res.render("NotFound", {metaDetails: {title: "Blog not found!", description: "The blog you're trying to locate on CoachOutdoor is not found..."}, recommendedBlogs: recommendedBlogsArray});
  }
})

router.get("/playground", (req, res)=>{
  Blog.find({}).then(arrayOfDocuments=>{
    res.render("Blog", {metaDetails: {}, userInformation: {userId: "492399402em00el30"}, recommendedBlogs: arrayOfDocuments.slice(0, 6)});
  })
})


module.exports = router;
