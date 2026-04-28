const app = require("./app");
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/devconnect")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});