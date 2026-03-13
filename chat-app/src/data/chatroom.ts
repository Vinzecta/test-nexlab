interface Chatroom {
    chatroomId: number;
    chatroomName: string;
    receiverId: number;
}

export let chatrooms : Chatroom[] = [
    {
        chatroomId: 1,
        chatroomName: "A room chat",
        receiverId: 2
    },
    {
        chatroomId: 2,
        chatroomName: "Project Discussion",
        receiverId: 3
    },
    {
        chatroomId: 3,
        chatroomName: "Team Meeting",
        receiverId: 4
    },
    {
        chatroomId: 4,
        chatroomName: "Weekend Plan",
        receiverId: 5
    },
    {
        chatroomId: 5,
        chatroomName: "Random Talk",
        receiverId: 6
    },
    {
        chatroomId: 6,
        chatroomName: "Work Updates",
        receiverId: 1
    },

    {
        chatroomId: 7,
        chatroomName: "Work Updates",
        receiverId: 7
    },

    {
        chatroomId: 8,
        chatroomName: "Work Updates",
        receiverId: 8
    },

    {
        chatroomId: 9,
        chatroomName: "Work Updates",
        receiverId: 9
    },

    {
        chatroomId: 10,
        chatroomName: "Work Updates",
        receiverId: 10
    }
];