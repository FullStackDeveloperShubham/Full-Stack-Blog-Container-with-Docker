import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from '@apollo/server/standalone';
import dotenv from "dotenv"
dotenv.config()

import { typeDefs } from "./typeDefs/typeDefs.js"
import { resolvers } from "./resolvers/resolvers.js";

// NOTE : database 
import connectToDB from "./DB/Connection.js";

// ! init the server 
connectToDB()
    .then(async () => {
        const server = new ApolloServer({
            typeDefs,
            resolvers
        })
        const { url } = await startStandaloneServer(server, {
            listen: { port: 4000 }
        })
        console.log(`${url}graphql`)
    })
    .catch((Error)=>{
        console.log("failed to start server ",Error)
    })
