const express = require("express");
const app = express();

const postRoutes = require("./routes/postRoutes");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.use("/", postRoutes);

module.exports = app;