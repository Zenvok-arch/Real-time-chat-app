import db from "../../_db.js"
import { withFilter } from "graphql-subscriptions";
import Message from "../models/message.model.js";



export const resolvers = {
    Query: {
        users() {
            return db.users
        },
        rooms() {
            return db.rooms
        },
        roomParticipant() {
            return db.roomParticipant
        },
       async messages(_, args) {
            return await Message
            .find({roomid : args.roomid})
                .sort({createdAt : 1})
        }
    },

    Room: {
       async messages(parent) {
            return await Message.find({roomid:parent.id})
        }
    },

     Mutation:{
         async sendMessage(_, args, { pubsub }) {

            if(!args.message.text?.trim()){
                throw new Error("Message can't be empty")
            }
            
            const message = {
                text: args.message.text,
                userid: args.message.userid,
                roomid: args.message.roomid
            };
            const savedMessage = await Message.create(message)
            pubsub.publish("ROOM_CHANNEL", { newMessage: savedMessage })

            return savedMessage
        }
    },

    Subscription: {
        newMessage: {
            subscribe: withFilter(
                (_, __, { pubsub }) => pubsub.asyncIterator("ROOM_CHANNEL"),
                (payload, args) => {
                    return payload.newMessage.roomid === args.roomid;
                }
            ),
        },
    },
}

