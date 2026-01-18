import { getAllBlogs } from '@/utils/blogApi'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import LoadingSkeleton from '../Loaders/LoadingSkeleton'
import BlogCard from './BlogCard'
import ErrorDisplay from '../Errors/ErrorDisplay'

function BlogList({ selectedBlogId, onSelectBlog }) {

    const {data: blogs, isLoading, isError, error, refetch} = useQuery({
        queryKey: ["blogs"],
        queryFn: getAllBlogs
    })

    

    if(isLoading) {
        return <div className="space-y-4">
            <LoadingSkeleton count={4} />
        </div>
    }

    if (isError) {
    return <ErrorDisplay error={error} onRetry={refetch}  />
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No blogs found. Create your first blog!</p>
      </div>
    );
  }
  
  return (
    <div className="grid gap-4">
        {blogs?.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            isSelected={selectedBlogId === blog.id}
            onClick={() => onSelectBlog(blog.id)}
          />
        ))}
      </div>
  )
}

export default BlogList