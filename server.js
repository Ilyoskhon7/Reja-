console.log("HI");
const { log } = require("console");

const express = require("express"); // expressni chaqiryapmiz
const app = express();
const http = require("http");
const fs = require("fs");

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

app.get("/", function (req, res) {
  res.render("harid");
});

app.get("/author", function (req, res) {
  res.render("author", { user: user });
});

app.post("/create-item", function (req, res) {
  res.json({ test: "success, Form dan ma'lumto kelyapti" });
});
app.get("/hi", function (req, res) {
  res.end("Hi Welcome PAGE");
});

app.get("/404", function (req, res) {
  res.end("XATO");
});

// 5: Server Qurish

const server = http.createServer(app);
let port = 3000;
server.listen(port, function () {
  console.log("Server 3000 portda ishlayapti");
});

// git commit --amend => :wq => Enter button.  => bu degani yangi yozilgan kodni avvalgisiga qo'shish ya'ni push qilishdan avval.
