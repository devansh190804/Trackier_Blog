const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  blog_id: {
        type: String,
        required: true,
        unique: true,
    },
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  banner:{
    type: String, //URL of image
    default: "https://images.pexels.com/photos/31735711/pexels-photo-31735711.jpeg"
  },
  des: {
  type: String,
  required: function () {
    return !this.draft; // des is required only if draft is false
  },
},
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  tags: {
        type: [String],
        required: true
    },
  draft: {
        type: Boolean,
        default: false
    },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model('Blog', blogSchema);