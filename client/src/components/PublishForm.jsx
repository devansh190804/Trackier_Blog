import React, { useContext, useState } from "react";
import AnimationWrapper from "../../common/AnimationWrapper";
import toast, { Toaster } from "react-hot-toast";
import { EditorContext } from "../pages/EditorPage";
import "../index.css";
import Tag from "./Tags";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { sendApiRequest } from "../../services/api";

const PublishForm = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  let characterLimit = 200;
  let tagLimit = 1;

  let {
    blog,
    blog: { banner, title, tags, des, content },
    setEditorState,
    setBlog,
  } = useContext(EditorContext);

  const handleCloseEvent = () => {
    setEditorState("editor");
  };

  const handleBlogTitleChange = (e) => {
    let input = e.target;

    setBlog({ ...blog, title: input.value });
  };

  const handleBlogDesChange = (e) => {
    let input = e.target;

    setBlog({ ...blog, des: input.value });
  };

  const handleTitleKeyDown = (e) => {
    if (e.keyCode == 13) {
      //enter key
      e.preventDefault();
    }
  };

  const handleKeyDown = (e) => {
    if (e.keyCode == 188 || e.keyCode == 13) {
      e.preventDefault();

      let tag = e.target.value;

      if (tags.length < tagLimit) {
        if (!tags.includes(tag) && tag.length) {
          setBlog({ ...blog, tags: [...tags, tag] });
        }
      } else {
        toast.error(`You can add max ${tagLimit} tags`);
      }

      e.target.value = "";
    }
  };

  const publishBlog = async (e) => {

    if (!title.length) {
      return toast.error("Write blog title before publishing");
    }

    if (!des.length || des.length > characterLimit) {
      return toast.error(
        `Write a description about your blog within ${characterLimit} character to publish`
      );
    }

    if (!tags.length) {
      return toast.error("Enter at least 1 tag to help us rank your blog ");
    }

    let loadingToast = toast.loading("Publishing....");

    let blogObj = {
      title,
      banner,
      des,
      content,
      tags,
      draft: false,
    };

    setLoading(true);
    try {
      const response = await sendApiRequest("POST", "/blog/", blogObj);
      if (!response.success) {
        throw new Error(response.message);
      }

      toast.dismiss(loadingToast);
      toast.success("Published 👍");

      console.log(response);
      setTimeout(() => {
        navigate("/");
      }, 500);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.log("POST_BLOG__API_RESPONSE ", error);
    }
    console.log("Blog submitted:", blogObj);
    setLoading(false);
  };

  return (
    <AnimationWrapper>
      <section className="w-screen min-h-screen grid items-center lg:grid-cols-2 py-16 lg:gap-4 px-6 lg:px-20">
        <Toaster />

        <button
          className="w-12 h-12 absolute right-[5vw] z-10 top-[5%] lg:top-[10%]"
          onClick={handleCloseEvent}
        >
          <i className="fi fi-br-cross"></i>
        </button>

        <div className="max-w-[550px] center">
          <p className="text-gray-800 mb-1">Preview</p>
          <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-200 mt-4">
            {/* <img src={banner} /> */}
          </div>

          <h1 className="text-4xl font-medium mt-2 leading-tight line-clamp-2">
            {title}
          </h1>

          <p className="font-gelasio line-clamp-2 text-xl leading-7 mt-4">
            {des}
          </p>
        </div>

        <div className="border-gray-200 lg:border-1 lg:pl-8">
          <p className="text-gray-800 mb-2 mt-9">Blog Title</p>
          <input
            type="text"
            placeholder="Blog Title"
            defaultValue={title}
            className="input-box pl-4"
            onChange={handleBlogTitleChange}
          />

          <p className="text-gray-800 mb-2 mt-9 ">
            Short description about your blog
          </p>
          <textarea
            maxLength={characterLimit}
            defaultValue={des}
            className="h-40 resize-none leading-7 input-box pl-4"
            onChange={handleBlogDesChange}
            onKeyDown={handleTitleKeyDown}
          ></textarea>

          <p className="mt-1 text-gray-800 text-sm text-right">
            {characterLimit - des.length} characters left
          </p>

          <p className="text-gray-800 mb-2 mt-9">
            Topics - ( Helps in searching and ranking your blog post )
          </p>

          <div className="relative input-box pl-2 py-2 pb-4">
            <input
              type="text"
              placeholder="Topic"
              className="sticky input-box bg-white top-0 left-0 pl-4 mb-3 focus:bg-white"
              onKeyDown={handleKeyDown}
            />

            {tags.map((tag, i) => {
              return <Tag tag={tag} tagIndex={i} key={i} />;
            })}
          </div>

          <p className="mt-1 mb-4 text-gray-800 text-right">
            {/* {tagLimit - tags.length} Tags left */}  1 Tag 
          </p>

          <Button onClick={publishBlog}>Publish</Button>
        </div>
      </section>
    </AnimationWrapper>
  );
};

export default PublishForm;
