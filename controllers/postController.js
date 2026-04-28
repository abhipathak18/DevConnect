const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  const { title, content } = req.body;

  await Post.create({
    title,
    content,
    author: req.user.id,
  });

  res.redirect("/dashboard");
};

exports.getPosts = async (req, res) => {
  const posts = await Post.find().populate("author");
  res.render("pages/dashboard", { posts });
};
