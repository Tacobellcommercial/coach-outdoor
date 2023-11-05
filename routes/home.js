const express = require("express");
const router = express.Router();
const Blog = require("../database/Blog.js");
const User = require("../database/User.js");

router.get("/", (req, res)=>{
  res.redirect("/home");
})

const descriptionParameter = "Discover the ultimate outdoor adventure companion at Coach Outdoor! Explore our in-depth reviews on hunting, camping, and fishing gear to make informed decisions. Unleash your inner explorer with expert insights, unbiased recommendations, and valuable tips. Experience the great outdoors like never before with Coach Outdoor's trusted guidance. Start your journey today!"
router.get("/home", async (req, res)=>{
  console.log(req.headers);
  const huntingBlogs = await Blog.find({tagTable: {$in: ["hunting"]}});
  const fishingBlogs = await Blog.find({tagTable: {$in: ["fishing"]}});
  const campingBlogs = await Blog.find({tagTable: {$in: ["camping"]}});

  Blog.find({}).then(arrayOfLatestBlogs=>{
    res.render("Home" , {
                          metaDetails: {title: "Coach Outdoor", description: descriptionParameter},
                          blogDetails: {
                                        latestBlogs: arrayOfLatestBlogs.slice(0,6),
                                        huntingBlogs: huntingBlogs.slice(0, 6),
                                        fishingBlogs: fishingBlogs.slice(0, 6),
                                        campingBlogs: campingBlogs.slice(0, 6)
                                       }
                        });
  })

})

module.exports = router;
