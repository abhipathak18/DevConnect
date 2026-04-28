const express = require("express");
const router = express.Router();

const Post = require("../models/Post");

// 🟢 Dashboard route
router.get("/dashboard", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author")   // 🔥 MOST IMPORTANT LINE
      .sort({ createdAt: -1 });

    res.render("pages/dashboard", { posts });

  } catch (err) {
    console.log(err);
    res.send("Error loading dashboard");
  }
});


// 🟢 Create Post
router.post("/create-post", async (req, res) => {
  try {
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content,
      author: req.user._id   // 🔥 user ID
    });

    await newPost.save();

    res.redirect("/dashboard");

  } catch (err) {
    console.log(err);
    res.send("Error creating post");
  }
});

module.exports = router;