require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

/*Routes*/
const homeRoute = require("./routes/home.js");

try{
  const adminRoute = require("./routes/admin.js");
  const blogRoute = require("./routes/blog.js");
}catch{
  console.log("Not in main");
}

const peopleRoute = require("./routes/people.js");
const categoryRoute = require("./routes/category.js");

const app = express();

mongoose.connect("mongodb+srv://tacobellcommercial:"+process.env.PASSWORD+"@cluster0.nqgcogu.mongodb.net/")

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));
app.set("view engine", "ejs");


app.use("/", homeRoute);
try{
  app.use("/admin", adminRoute);
  app.use("/", blogRoute);
}catch{
  console.log("Not in main");
}
app.use("/", peopleRoute);
app.use("/", categoryRoute);


app.listen(3000 || process.env.PORT, ()=>{
  console.log("Listening on 3000");
})
