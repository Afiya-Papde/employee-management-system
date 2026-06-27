const express = require("express");
const app = express();

app.listen(7000, () => {
  console.log("TEST SERVER RUNNING");
});

console.log("START");
setInterval(() => {
  console.log("alive");
}, 5000);