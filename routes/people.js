const express = require("express");
const router = express.Router();

const User = require("../database/User.js");
const Blog = require("../database/Blog.js");

router.get("/people/:id", (req, res)=>{
  User.find({_id: req.params.id}).then(arrayOfDocuments=>{
    if (arrayOfDocuments.length === 0){
      res.send("Error");
    }else{
      let personObject = arrayOfDocuments[0];
      let fullName = personObject.firstName + " " +personObject.lastName

      Blog.find({userId: req.params.id}).then(blogPostsArray=>{
        res.render("Person", {
                                userInformation:
                                {
                                  firstName:
                                  personObject.firstName,
                                  lastName: personObject.lastName,
                                  description: personObject.description,
                                  profilePicture: personObject.profilePicture,
                                  blogPosts: blogPostsArray,
                                  userId: personObject._id
                                },
                               metaDetails:
                                {
                                  title: fullName,
                                  description: "Profile information and background of " + fullName + " for Coach Outdoor"
                                }
                              }
                    )
      })

    }
  })
})

module.exports = router;
