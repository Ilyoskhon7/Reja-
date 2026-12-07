const { log } = require("console");
const http = require("http");

const mongodb = require("mongodb");

let db;
const ConnectionString =
  "mongodb+srv://ilyosbeea_db_user:qiZZIgolFSGg2Z4X@cluster0.llaoctm.mongodb.net/REJA?retryWrites=true&w=majority";

mongodb.connect(
  ConnectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) {
      console.log("Error");
    } else {
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let port = 3000;
      server.listen(port, function () {
        console.log("Server 3000 portda ishlayapti");
      });
    }
  },
);
