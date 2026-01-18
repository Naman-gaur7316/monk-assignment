import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
} from "../ui/card";
import { formatdate } from "@/utils/helper";

function BlogCard({ blog, isSelected, onClick }) {
  return (
    <Card onClick={onClick} className={`overflow-clip pt-0 gap-0 cursor-pointer  ${isSelected ? "bg-gray-200" : "bg-white"}`}>
        <div className="relative h-[200px] overflow-clip">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="object-cover h-full w-full"
          />
          <div className="absolute bg-black top-3 right-2 px-2 py-1 text-white text-sm font-semibold rounded-xl">
            {formatdate(blog.date)}
          </div>
        </div>
      
      <CardContent className="px-2">
        <h2 className="text-xl font-bold my-2">{blog.title}</h2>
        <CardDescription>
          <p className=" line-clamp-3">{blog.description}</p>
        </CardDescription>
        <div className="flex gap-3 pt-4">
          {blog.category.map((cat, i) => (
            <div
              key={i}
              className="bg-blue-600 px-3 py-1.5 rounded-full text-sm text-white"
            >
              {cat.toLowerCase()}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default BlogCard;
