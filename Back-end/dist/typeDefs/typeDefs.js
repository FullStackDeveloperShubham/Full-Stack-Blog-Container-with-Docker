import gql from "graphql-tag";
// import { User } from "../Schema/User/User.schema.js"
//  ! Define the query
export const typeDefs = gql `
  type User {
    name:String!
    email:String!
    address:String!
    pin:Int!
    createdAt: String!
    updatedAt: String!
  }

  type Blog {
    _id: ID!
    title:String!
    description:String!
    author:String!
    createdAt: String
    updatedAt: String
  }

  type Query {
    users:[User!]!
    blog:[Blog!]!
  }

  # USER   
  input CreateUser {
    name:String!
    email:String!
    address:String!
    pin:Int!
  }

  input UpdateUser {
    name:String
    email:String
    address:String
    pin:Int
  }

  # BLOG
  input CreateBlog {
  title: String!
  description: String!
  author: String!
}


  input UpdateBlog {
    title:String
    description:String
    author:String
  }
  
  type Mutation {
    # USER : mutation
    addUser(input:CreateUser!):User
    updateUser(id:ID!,input:UpdateUser!):User
    deleteUser(id:ID!):User

    # BLOG : mutation
    addBlog(input:CreateBlog!):Blog
    updateBlog(id:ID!,input:UpdateBlog):Blog
    deleteBlog(id:ID!):Blog
  }
`;
