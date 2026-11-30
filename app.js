require("dotenv").config({ path: __dirname + '/.env' });
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

/*Routes*/
const homeRoute = require("./routes/home.js");
const peopleRoute = require("./routes/people.js");
const blogRoute = require("./routes/blog.js");
const categoryRoute = require("./routes/category.js");
const notfoundRoute = require("./routes/notfound.js");


const app = express();

/* ADMIN SECTION */
try{
  const adminRoute = require("./routes/admin.js");
  app.use("/admin", adminRoute);
}catch{
  console.log("1");
  console.log("Not in main");
}
/**/

mongoose.connect("mongodb+srv://tacobellcommercial:"+process.env.CO_PASSWORD+"@cluster0.nqgcogu.mongodb.net/")

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));
app.set("view engine", "ejs");


app.use("/", homeRoute);
app.use("/", peopleRoute);
app.use("/", blogRoute);
app.use("/", categoryRoute);
app.use("/", notfoundRoute);


app.listen(3000 || process.env.PORT, ()=>{
  console.log("Listening on 3000");
})
