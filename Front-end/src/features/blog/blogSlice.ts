import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { request, gql } from 'graphql-request'
import type { Blog } from '../blog/blogTypes.ts'

const endpoint = 'http://localhost:4000/graphql'

// ! blog blog i.e. data , status , error
interface BlogState {
  blog: Blog[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

// ! IntialeState
const initialState: BlogState = {
  blog: [], // NOTE : blog data
  status: 'idle', // NOTE : api status
  error: null, // NOTE : if error
}

// ! GET ALL : blogs 
// ! featch all blogs 
export const fetchBlogs = createAsyncThunk<Blog[]>(
  'blog/fetchBlogs',
  async () => {
    const query = gql`
      query {
        blog {
           _id
            updatedAt
            title
            description
            createdAt
            author
        }
      }
    `
    const data = await request<{ blog: Blog[] }>(endpoint, query)
    console.log("Blog data from blog slice ", data)
    return data.blog
  }
)

type BlogInput = {
  title: string
  description: string
  author: string
}

// ! INSERT blog
export const insertBlog = createAsyncThunk<Blog, BlogInput>(
  'blog/insertBlog',
  async (newBlog: BlogInput, { rejectWithValue }) => {
    const mutation = gql`
  mutation AddBlog($input: CreateBlog!) {
    addBlog(input: $input) {
      _id
      title
      description
      author
    }
  }
`

    const variables = {
      input: newBlog,
    }

    try {
      const response = await request<{ addBlog: Blog }>(endpoint, mutation, variables)
      return response.addBlog
    } catch (error: any) {
      console.error("GraphQL Error:", error.response?.errors || error.message)
      return rejectWithValue(error.message)
    }
  }
)

// ! DELETE blog
export const deleteBlog = createAsyncThunk(
  'blog/deleteBlog',
  async (id: string) => {
    const mutation = gql`
      mutation DeleteBlog($deleteBlogId: ID!) {
        deleteBlog(id: $deleteBlogId) {
          _id
        }
      }
    `
    const variables = {
      deleteBlogId: id,
    }

    await request(endpoint, mutation, variables)
    return id
  }
)
// ! Create Blog Slice
const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // NOTE : GET all blogs
      .addCase(fetchBlogs.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchBlogs.fulfilled, (state, action: PayloadAction<Blog[]>) => {
        state.status = 'succeeded'
        state.blog = action.payload
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Something went wrong'
      })
      // NOTE : POST  all blogs 
      .addCase(insertBlog.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(insertBlog.fulfilled, (state, action: PayloadAction<Blog>) => {
        state.status = 'succeeded'
        state.blog.push(action.payload)
      })
      .addCase(insertBlog.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Something went wrong'
      })
      // NOTE : DELETE blog
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blog = state.blog.filter(blog => blog._id !== action.payload)
      })
  },
})

export default blogSlice.reducer
