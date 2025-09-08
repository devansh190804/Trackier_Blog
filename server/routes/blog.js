const express = require("express");
const router = express.Router();

const {
  AddBlog,
  GetBlog, 
  DeleteBlog, 
  UpdateBlog,
  AuthorBlog,
  AllBlogs
} = require("../controllers/blog");
const { auth } = require("../middlewares/auth");


router.post("/", auth, AddBlog);
router.get("/", AllBlogs)
router.get("/:id", GetBlog)
router.get("/authorblog/:id", AuthorBlog)
router.patch("/:id", UpdateBlog)
router.delete("/:id",auth, DeleteBlog)

module.exports = router;
