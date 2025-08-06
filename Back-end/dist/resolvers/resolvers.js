import { User } from "../Schema/User/User.schema.js";
import { Blog } from "../Schema/Blog/Blog.schema.js";
export const resolvers = {
    Query: {
        // USERS : Query
        users: async () => {
            try {
                const users = await User.find();
                return users ?? [];
            }
            catch (error) {
                console.log("Error while fetching usre:", error);
                return [];
            }
        },
        // BLOG : Query
        blog: async () => {
            try {
                const blogs = await Blog.find();
                console.log("all blogs from resolvers blog function", blogs);
                return blogs ?? [];
            }
            catch (error) {
                console.log("Error while fetching blog", error);
                return [];
            }
        }
    },
    Mutation: {
        // USER : mutation method
        addUser: async (_, { input }) => {
            const newUser = await User.create(input);
            console.log("new created user ", newUser);
            return newUser;
        },
        updateUser: async (_, args) => {
            const { id, input } = args;
            console.log("ID comes for update the user", id);
            try {
                const updatedUser = await User.findByIdAndUpdate(id, input, {
                    new: true // Return the updated document
                });
                if (!updatedUser) {
                    throw new Error("User not found");
                }
                console.log("Updated user", updatedUser);
                return updatedUser; // ✅ Return the result!
            }
            catch (error) {
                console.log("Error while updating the user", error);
                throw new Error("Failed to update user");
            }
        },
        deleteUser: async (_, args) => {
            console.log("This ID come for delete user", args.id);
            try {
                const deletedUser = await User.findByIdAndDelete(args.id);
                console.log("Delete user ", deletedUser);
                return deletedUser;
            }
            catch (error) {
                console.log("Error while delete user", error);
                throw new Error("Error while deleting the user");
            }
        },
        // BLOG : mutation method
        addBlog: async (_, { input }) => {
            const newBlog = await Blog.create(input);
            return newBlog;
        },
        updateBlog: async (_, args) => {
            const { id, input } = args;
            console.log("This id come for update the blog", id);
            try {
                const UpdatedBlog = await Blog.findByIdAndUpdate(id, input, {
                    new: true
                });
                console.log("Updated blog ", UpdatedBlog);
                return UpdatedBlog;
            }
            catch (error) {
                console.log("Error while update the blog");
                throw new Error("Error while updating the blog");
            }
        },
        deleteBlog: async (_, args) => {
            const { id } = args;
            console.log("This id comes for deleting the blog", id);
            try {
                const DeletedBlog = await Blog.findByIdAndDelete(id);
                console.log("Deleted blog", DeletedBlog);
                return DeletedBlog;
            }
            catch (error) {
                console.log("Error while deleting the blog");
                throw new Error("Error while deleting the blog");
            }
        }
    }
};
