export const typeDefs = `#graphql

    type User{
        id:ID!,
        name:String!
    },
    type Room{
        id:ID!,
        type:String!,
        name:String
        messages:[Message]
    },
    type RoomParticipant{
        id:ID!,
        userid:ID!
        roomid:ID!
    },
    type Message{
        id: ID!
        text:String!,
        userid:ID!
        roomid:ID!
        createdAt:String!
    }

    type Query {
        users: [User],
        rooms: [Room],
        roomParticipant: [RoomParticipant],
        messages(roomid:ID!): [Message]

    }

    type Mutation{
        sendMessage(message:AddMessage!): Message
    }

    input AddMessage{
        text:String!
        userid:ID!
        roomid:ID!
    }

    type Subscription {
        newMessage(roomid:ID!):Message
    }









`