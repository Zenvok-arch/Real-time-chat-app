import  express from 'express'
import cors from 'cors';
import { expressMiddleware } from '@as-integrations/express5';
import { ApolloServer } from "@apollo/server";
import { PubSub } from "graphql-subscriptions";
import { createServer } from 'http'
import { typeDefs } from './graphql/typedefs.js';
import { resolvers } from './graphql/resolvers.js';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/use/ws';
import { makeExecutableSchema } from '@graphql-tools/schema';


const app = express()

// creating new pubsub instance
const pubsub = new PubSub();
app.use(express.json())


const httpServer = createServer(app)
const schema = makeExecutableSchema({ typeDefs, resolvers });


const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql"
})

const serverCleanup = useServer({
    schema, context: async () => ({
        pubsub
    })
}, wsServer,);

const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: async () => ({
        pubsub
    }),
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer }),
    {
        async serverWillStart() {
            return {
                async drainServer() {
                    await serverCleanup.dispose();
                },
            };
        },
    }
    ]

})

await server.start();




app.use('/graphql',
    cors(),
    expressMiddleware(server, {
        context: async () => ({
            pubsub
        })
    }

    )

)


export default httpServer; 

