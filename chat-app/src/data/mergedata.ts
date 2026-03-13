import { chatcontent } from "./chatcontent.ts";
import { users } from "./users.ts";
import { chatrooms } from "./chatroom.ts";

const userMap: Record<number, typeof users[0]> = Object.fromEntries(users.map((u) => [u.id, u]));
const chatRoomMerge = chatrooms.map((room) => ({
    ...room,
    ...userMap[room.receiverId]
}));

const chatRoomMergeMap: Record<number, typeof chatRoomMerge[0]> = Object.fromEntries(chatRoomMerge.map((c) => [c.chatroomId, c]));
export const chatContentMerge = chatcontent.map((content) => ({
    ...content,
    ...chatRoomMergeMap[content.chatroomId]
}));

console.log(chatContentMerge)
