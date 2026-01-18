import { useQuery } from "@tanstack/react-query";
import { Calendar, FileText } from "lucide-react";
import React from "react";
import { Card, CardContent, CardDescription } from "../ui/card";
import { getBlogById } from "@/utils/blogApi";
import ErrorDisplay from "../Errors/ErrorDisplay";
import { formatdate } from "@/utils/helper";
import { Skeleton } from "../ui/skeleton";

function BlogDetails({ blogId }) {
  const {
    data: blog,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId),
    enabled: !!blogId,
  });

  if (isLoading) {
    return (
      <div className="py-4 px-3 space-y-5">
        <Skeleton className="w-full h-[350px] rounded-xl" />

        <Skeleton className="h-10 w-3/4" />

        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-4 w-28" />
          </div>

          <div className="flex items-center gap-3">
            <Skeleton className="h-4 w-20" />
            <div className="flex gap-3">
              <Skeleton className="h-7 w-20 rounded-full" />
              <Skeleton className="h-7 w-16 rounded-full" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-muted p-4 space-y-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[95%]" />
          <Skeleton className="h-4 w-[85%]" />
        </div>

        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[98%]" />
          <Skeleton className="h-4 w-[96%]" />
          <Skeleton className="h-4 w-[90%]" />
          <Skeleton className="h-4 w-[85%]" />
        </div>
      </div>
    );
  }

  if (isError) {
    <ErrorDisplay error={error} onRetry={refetch} />;
  }

  if (!blogId) {
    return (
      <Card className="h-full flex items-center justify-center bg-gray-50">
        <CardContent className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Select a blog to view details</p>
        </CardContent>
      </Card>
    );
  }
  return (
    <div className="py-4 px-3">
      <div className="overflow-clip">
        <img
          src={blog?.coverImage}
          className="w-full h-[350px] object-cover rounded-xl"
          alt={blog?.title}
        />
      </div>
      <h1 className="my-4 font-bold text-4xl">{blog?.title}</h1>
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-2">
          <Calendar />
          <span>{formatdate(blog?.date)}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-bold">Category:</span>
          <div className="flex gap-3">
            {blog?.category.map((cat, i) => (
              <div
                key={i}
                className="bg-blue-600 px-3 py-1.5 rounded-full text-sm text-white"
              >
                {cat.toLowerCase()}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-blue-200 my-3 border-l-4 border-blue-500 p-3 rounded-xl">
        <h3 className="font-semibold my-2 text-blue-700 text-xl">At glance</h3>
        {blog?.description}
      </div>
      <p className="my-2">{blog?.content}</p>
    </div>
  );
}

export default BlogDetails;
