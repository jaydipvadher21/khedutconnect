import Post from "../models/Post.js";
import { uploadImage } from "../config/cloudinary.js";

export const createPost = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    let image = req.body.image;
    if (req.file) {
      image = await uploadImage(req.file, "posts");
    }

    const post = await Post.create({
      title: title.trim(),
      description: description.trim(),
      category: category?.trim(),
      image,
      user: req.user._id,
    });

    const populated = await Post.findById(post._id).populate(
      "user",
      "name village profileImage role isVerifiedExpert"
    );

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};

    const posts = await Post.find(filter)
      .populate("user", "name village profileImage role isVerifiedExpert")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const uid = req.user._id.toString();
    const idx = post.likes.findIndex((id) => id.toString() === uid);
    if (idx >= 0) {
      post.likes.splice(idx, 1);
    } else {
      post.likes.push(req.user._id);
    }
    await post.save();

    const populated = await Post.findById(post._id).populate(
      "user",
      "name village profileImage"
    );
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const isOwner = post.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
