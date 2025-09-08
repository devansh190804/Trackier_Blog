import React, { useEffect, useState } from 'react'
import { blogCategories, blog_data } from '../assets/assets'
import BlogCard from './BlogCard'
import { sendApiRequest } from '../../services/api'



const BlogList = () => {

    const [menu, setMenu] = useState("Overview")
      const [loading, setLoading] = useState(true);
        const [blogs, setBlogs] = useState([]);




const fetchBlogs = () => {
    setLoading(true);
    sendApiRequest("GET", "/blog/")
      .then(res => {
        if (res.success && Array.isArray(res.blogs)) {
          setBlogs(res.blogs);
        } else {
          setBlogs([]);
        }
      })
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div>
        <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
             <div className="flex justify-end gap-2 space-x-6 overflow-x-auto items-center">
            {/* {blogCategories.map((item)=>(
                <div key={item} className='relative'>
                    <button onClick={()=> setMenu(item)}
                        className={`py-4 text-md font-light transition-colors duration-200 ${
                            menu === item
                            ? "text-gray-900  border-gray-800"
                            : "text-gray-500 hover:text-gray-900"
                            }`}>
                        {item}

                    </button>
                </div>
            ))} */}

            </div>
        </div>
              {/* ----blog card----- */}
               <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24 mx-auto max-w-[85rem] px-6'> 
                {blogs.slice().reverse().map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
               {/* {blogs.filter((blog)=> menu === "Overview" ? true : blog.tags === menu).reverse().map((blog)=> <BlogCard key={blog._id} blog={blog}/> )} */}
        </div>
    </div>
  )
}

export default BlogList