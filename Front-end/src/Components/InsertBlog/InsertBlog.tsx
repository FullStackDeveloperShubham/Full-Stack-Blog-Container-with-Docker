import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../../store/store.ts'
import { insertBlog } from '../../features/blog/blogSlice'

const InsertBlog = () => {
  const dispatch = useDispatch<AppDispatch>()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    author: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(insertBlog({
      title: formData.title,
      description: formData.description,
      author: formData.author,
    }))
    // Optionally: clear form or show success message
    setFormData({ title: '', description: '', author: '' })
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="input input-bordered w-full"
          value={formData.title}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          className="textarea textarea-bordered w-full"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          className="input input-bordered w-full"
          value={formData.author}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary w-full">
          Submit Blog
        </button>
      </form>
    </div>
  )
}

export default InsertBlog
