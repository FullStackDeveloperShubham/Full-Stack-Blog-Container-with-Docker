import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks/hooks.ts'
import { fetchBlogs, deleteBlog } from '../../features/blog/blogSlice.ts'

const BlogUI: React.FC = () => {
  const dispatch = useAppDispatch()
  const { blog, status, error } = useAppSelector((state) => state.blog)
  // console.log("All blogs", blog)

  useEffect(() => {
    console.log("useEffect in blog UI")
    dispatch(fetchBlogs())
  }, [dispatch])

  // ! hanldeDelete blog
  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      dispatch(deleteBlog(id))
    }
  }

  if (status === 'loading') {
    return (
      <div className="flex justify-center mt-10">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <div className="alert alert-error mt-4">
        <span>Error: {error}</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  {blog.map((blog) => (
    <div key={blog._id} className="card bg-base-100 shadow-xl border border-base-300">
      <div className="card-body">
        <h2 className="card-title text-primary">
          {blog.title}
          <div className="badge badge-accent ml-2">Blog</div>
        </h2>

        <p className="text-black mb-2">{blog.description}</p>

        <div className="text-sm space-y-1">
          <p>
            <span className="font-semibold text-gray-600">Author:</span> {blog.author}
          </p>
          <p>
            <span className="font-semibold text-gray-600">Created:</span>{" "}
            {new Date(Number(blog.createdAt)).toLocaleString()}
          </p>
          <p>
            <span className="font-semibold text-gray-600">Updated:</span>{" "}
            {new Date(Number(blog.updatedAt)).toLocaleString()}
          </p>
        </div>

        <div className="card-actions justify-end mt-4">
          <button
            onClick={() => handleDelete(blog._id)}
            className="btn btn-sm btn-error"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  ))}
</div>

  )
}

export default BlogUI
