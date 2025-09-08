import React from "react";
import { useNavigate } from "react-router-dom";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const BlogCard = ({ blog }) => {
  // const { title, description, category, image, _id } = blog;
   let { title, des, tags, banner, _id } = blog;
  title = typeof title === 'string' ? title : 'Untitled Blog';
  des = typeof des === 'string' ? des : 'No description available.';
  banner = banner || '/default-image.jpg';  // fallback image
  tags = Array.isArray(tags) ? tags : [];
  _id = _id || '';

  const navigate = useNavigate();
  return (
    <div>
      <Card onClick={() => navigate(`/blog/${_id}`)} className={"rounded-lg overflow-hidden shadow hover:scale-102 p-0 m-0"}>
        <AspectRatio ratio={16 / 9}>
        <img src={banner} alt="" className="aspect-video w-full object-cover" />
        </AspectRatio>
        <Badge variant="secondary" className={"ml-5 mt-2 px-3 py-1 inline-block"}>{tags}</Badge>

        <div className="p-5">
          <h5 className="mb-2 font-medium text-gray-900">{title.slice(0, 80)}</h5>
          <p className="mb-3 text-xs text-gray-600">
            {des.slice(0, 80)}
          </p>
        </div>
      </Card>
    </div>
    
  );
};

export default BlogCard;
