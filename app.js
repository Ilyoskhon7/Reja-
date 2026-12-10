console.log("HI");
const { log } = require("console");

const express = require("express"); // expressni chaqiryapmiz
const app = express();
const fs = require("fs");

const db = require("./server").db();
const mongodb = require("mongodb");

let user;
fs.readFile("database/user.json", "utf-8", (err, data) => {
  if (err) {
    console.log("ERROR");
  } else {
    user = JSON.parse(data);
  }
});

// 1 - bosqichda : Expressga kirib kelayotgan ma'lumotlarga bogliq kodlar yoziladi.

app.use(express.static("public")); // Bu har qanday browserdan kelayotgan requestlar uchun public folder ochiq degani
app.use(express.json()); // Json datani object data ga o'zgartirib beradi.
app.use(express.urlencoded({ extended: true })); // HTML dagi Form tag dan kelgan ma'lumotlarni qabul qilish uchun.
// 2: Sessions

// 3: BSS - backend server site rendering  -> backend orqali fronteedn yasash

app.set("views", "views"); // view larni shu folder "view" deb nomlangan folderda qidiradi.
app.set("view engine", "ejs");

// 4: Routes.

app.get("/", (req, res) => {
  //.  malumotni topib, uni array qilib console ga chiqaryapti.
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log("ERROR");
        res.end("Smtn went wrong");
      } else {
        console.log(data);
        res.render("reja", { items: data });
      }
    });
});

app.get("/author", function (req, res) {
  res.render("author", { user: user });
});

app.post("/create-item", (req, res) => {
  //Databasega ma'lumot yuborish,yozish.
  console.log(req.body);
  const new_reja = req.body.reja;
  console.log(new_reja);
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    // console.log(data.ops);
    res.json(data.ops[0]);
  });
});

app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    function (err, data) {
      res.json({ state: "success" });
    },
  );
});

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    {
      _id: new mongodb.ObjectId(data.id),
    },
    { $set: { reja: data.new_input } },
    function (err, data) {
      res.json({ state: "succces" });
    },
  );
});

app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(function () {
      res.json({ state: "Hamma rejalar o'chirildi" });
    });
  }
});

module.exports = app;

// 5: Server Qurish

// git commit --amend => :wq => Enter button.  => bu degani yangi yozilgan kodni avvalgisiga qo'shish ya'ni push qilishdan avval.
