const express = require("express");
const router = express.Router();

const Blog = require("../database/Blog.js");

router.get("/category/:category", async (req, res)=>{
  const categoryBlogs = await Blog.find({tagTable: {$in: [req.params.category]}})
  const metaDescription = {
    "hunting" : "Here for all your hunting needs, including kits, gears, and weapons.",
    "fishing" : "Ranging from rods to kayaks, we have all the best reviews on products for your fishing adventures.",
    "camping" : "Looking for premium camping products and in depth but easy to understand reviews? Here's your camping section."
  }
  const recommendedBlogs = await Blog.find({});

  let titleCapitalized = req.params.category.charAt(0).toUpperCase() + req.params.category.slice(1);
  res.render("Category", {
                        metaDetails: {title: titleCapitalized, description: metaDescription[req.params.category]},
                        categoryBlogs: categoryBlogs,
                        recommendedBlogs: recommendedBlogs.slice(0, 6)
                        });
})

router.get("/sub-category/:subcategory", async (req, res)=>{
  const subcategoryBlogs = await Blog.find({tagTable: {$in: [req.params.subcategory]}});
  const recommendedBlogs = await Blog.find({});

  let titleCapitalized = req.params.subcategory.charAt(0).toUpperCase() + req.params.subcategory.slice(1);
  res.render("Category", {
                        metaDetails: {title: titleCapitalized},
                        categoryBlogs: subcategoryBlogs,
                        recommendedBlogs: recommendedBlogs.slice(0, 6)
                        })

})


module.exports = router;
