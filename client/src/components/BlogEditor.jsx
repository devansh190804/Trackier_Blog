import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/Trackier_Logo-1.png";
import defaultBanner from "../assets/Blog-Banner.jpg";
import "../index.css";
import AnimationWrapper from "../../common/AnimationWrapper.jsx";
import { Toaster, toast } from "react-hot-toast";
import { EditorContext } from "../pages/EditorPage.jsx";
import { tools } from "../Tools.jsx";
import { Button } from "./ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Textarea } from "@/components/ui/textarea";
import { sendApiRequest } from "../../services/api";
import EditorJS from "@editorjs/editorjs";

import "../index.css"



const BlogEditor = () => {
  const navigate = useNavigate();
  
  // const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true);

  let {
    blog,
    blog: { title, banner, content, tags, des },
    setBlog,
    textEditor,
    setTextEditor,
    setEditorState,
  } = useContext(EditorContext);

 
  useEffect(() => {
     setTextEditor(new EditorJS({
        holder: "textEditor",
        data: content,
        tools: tools,
        placeholder: "Let's write an awesome story",
      }),
    )

  }, []);

  const handleBannerUpload = (e) => {
    let img = e.target.files[0];
  };

  const handleTitleKeyDown = (e) => {
    if (e.keyCode == 32) {
      //enter key
      e.preventDefault();
    }
  };

  const handleTitleChange = (e) => {
    let input = e.target;

    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";

    setBlog({ ...blog, title: input.value });
  };

  const handlePublishEvent = () => {
    // if (!banner.length) {
    //   return toast.error("Upload a blog banner to publish it");
    // }

    if (!title.length) {
      return toast.error("Write blog title to publish it ");
    }

    if (textEditor.isReady) {
      textEditor
        .save()
        .then((data) => {
          if (data.blocks.length) {
            setBlog({ ...blog, content: data });
            setEditorState("publish");
          } else {
            return toast.error("Write something in your blog to publish it");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleSaveDraft = async (e) => {
    if (!title.length) {
      return toast.error("Write blog title before saving it as a draft");
    }

    let loadingToast = toast.loading("Saving Draft....");


    if (textEditor.isReady) {
      const content = await textEditor.save()
      if (!content.blocks.length) {
        toast.dismiss(loadingToast);
        return toast.error("Write something in your blog before saving");
      }


    let blogObj = {
      title,
      banner,
      des,
      content,
      tags,
      draft: true,
    };

    setLoading(true);
    try {
      const response = await sendApiRequest("POST", "/blog/", blogObj);
      if (!response.success) {
        throw new Error(response.message);
      }

      toast.dismiss(loadingToast);
      toast.success("Draft Saved 👍");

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

    }
  };
  

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="flex-none">
          <img src={logo} alt="logo" className="w-50" />
        </Link>

        <p className="max-md:hidden text-black line-clamp-1">
          {title.length ? title : "New Blog"}
        </p>

        <div className="flex items-center gap-3 md:gap-6 ml-auto">
          <Button onClick={handlePublishEvent} size={"lg"}>
            Publish
          </Button>

          <Button variant={"outline"} size={"lg"} onClick={handleSaveDraft}>
            Save Draft
          </Button>
        </div>
      </nav>
      <Toaster />
      <AnimationWrapper>
        <section className="m-4">
          <div className="mx-auto max-w-[900px] w-full">
            <div className="relative aspect-video hover:80 bg-white border-4 border-gray-100">
              <label htmlFor="uploadBanner">
                <AspectRatio ratio={16 / 9}>
                  {/* <img
                    src={defaultBanner}
                    alt="Image"
                    className="rounded-md object-cover"
                  /> */}
                </AspectRatio>
                <input
                  id="uploadBanner"
                  type="file"
                  accept=".png, .jpg, .jpeg"
                  hidden
                  onChange={handleBannerUpload}
                />
              </label>
            </div>

            <Textarea
              defaultValue={title}
              placeholder="Blog Title"
              className={
                "w-full h-20 outline-none resize-none mt-10 leading-tight placeholder:opacity-40"
              }
              onKeyDown={handleTitleKeyDown}
              onChange={handleTitleChange}
            />

            <hr className="w-full opacity-10 my-5" />

            <div id="textEditor"></div>
            {/* <Editor data={data} onChange={setData} editorBlock="editorjs-container" /> */}
          </div>
        </section>
      </AnimationWrapper>
    </>
  );
};

export default BlogEditor;
