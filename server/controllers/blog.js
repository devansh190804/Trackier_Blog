const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Blog = require("../models/blog");
const blog = require("../models/blog");
const createError = require("http-errors");
const { isValidObjectId } = require("mongoose");
const { nanoid } = require("nanoid")



const default_Image = "https://images.pexels.com/photos/31735711/pexels-photo-31735711.jpeg";


exports.AddBlog = async (req, res, next ) => {
try {
    let { title, des, banner, tags, content, draft } = req.body;
    const { _id } = req.user;

    if (!isValidObjectId(_id)) {
        throw createError(400, "Invalid Id");
    }

    if (!title.length) {
        throw createError(400, "You must provide a title");

    }

    if (!draft) {
        if (!title || !content || !tags || !des) {
        throw createError(400, "All fields are required");
         }
     }
    
  if (typeof content === 'object') {
    content = JSON.stringify(content); 
}

    tags = tags.map(tag => tag.toLowerCase());

     let blog_id = title.replace(/[^a-zA-Z0-9]/g, ' ').replace(/\s+/g, "-").trim() + nanoid();

    const user = await User.findById(_id);
    if (!user) {
        throw createError(400, "User not found");
    }
    const newBlog = new Blog({
        title,
        des,
        banner: banner || default_Image ,
        tags,
        content,
        author: _id,
        blog_id,
        draft: Boolean(draft)
    })

    const savedBlog = await newBlog.save();

    res.status(201).json({
      success: true,
      message: "blog added successfully",
      savedBlog,
    });
} catch (error) {
    next(error);
}
}

// get single selected blog details
exports.GetBlog = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId( id )) {
            throw createError(404, "Invalid Blog Id"); 
        }

        const blog = await Blog.findById(id)
      
        if (!blog) {
            throw createError(404, "Blog not found");
        }
        res.status(200).json({
            success: true,
            blog
        })
    } catch (error) {
        next(error);
    }
}


// get all blogs
exports.AllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find();
        if (!blogs) {
            throw createError(400, "No blogs found"); 
        }
        res.status(200).json({
            success: true,
            blogs
        })
    } catch (error) {
        next(error);
    }
}

//get blogs by author
exports.AuthorBlog = async (req, res) => {
    try {
        const { id } = req.params; //author id
        const blogs = await Blog.find({ author:id });

        if (!blogs) {
            throw createError(400, "No blogs found for this author"); 
        }
        
        res.status(200).json({
            success: true,
            blogs
        })
    } catch (error) {
        next(error);
    }
}

exports.UpdateBlog = async (req, res, next) => {
    try {
        const { id } = req.params; // blog id
        const { title, content, category } = req.body;

        if (!isValidObjectId( id )) {
            throw createError(404, "Invalid Blog Id"); 
        }

        const blog = await Blog.findById( id ) ;
        if (!blog) {
            throw createError(404, "Blog not found"); 
        }

        // if (!blog.author.equals(req.user.id)) {
        //   throw createError(403, "Only the author can update this blog");
        // }
        if (title !== undefined) blog.title = title;
        if (content !== undefined) blog.content = content;
        if (category !== undefined) blog.category = category;

        const updatedBlog = await blog.save();
        
        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            updatedBlog,
        });
    } catch (error) {
        next(error);
    }
}


// Delete Blog
exports.DeleteBlog = async (req, res, next) => {
    try {
        const { id } = req.params; //blog id
        if (!isValidObjectId( id )) {
            throw createError(404, "Invalid Blog Id"); 
        }
        const blog = await Blog.findById(id)

        if (!blog) {
            throw createError(404, "Blog not found");    
        }
         
        if (blog.author.toString() !== req.user._id.toString()) {
            throw createError(403, "Only the author can delete this blog");
        }

       await Blog.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}