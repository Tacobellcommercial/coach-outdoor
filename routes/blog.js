const express = require("express");
const jsdom = require("jsdom");
const router = express.Router();

const Blog = require("../database/Blog.js");
const User = require("../database/User.js");

router.get("/blog/:id", (req, res)=>{
  Blog.find({_id: req.params.id}).then(arrayOfDocuments=>{
    if (arrayOfDocuments.length > 0){

      const blogObject = arrayOfDocuments[0];

      const metaDetails = {title: blogObject.title, description: blogObject.metaDescription}

      User.find({_id: blogObject.userId}).then(userObject=>{
        let userAboutInformation = {description: userObject[0].description, profilePicture: userObject[0].profilePicture}
        Blog.find({}).then(recommendedBlogsArray=>{
          res.render("BlogPage", {metaDetails: metaDetails, blogObject: blogObject, recommendedBlogs: recommendedBlogsArray.slice(0, 6), userAboutInformation});
        })

      })

    }else{
      res.render("Error");
    }
  })
})

router.get("/playground", (req, res)=>{
  Blog.find({}).then(arrayOfDocuments=>{
    res.render("Blog", {metaDetails: {}, userInformation: {userId: "492399402em00el30"}, recommendedBlogs: arrayOfDocuments.slice(0, 6)});
  })
})


module.exports = router;
