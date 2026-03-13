interface Message {
  messageContent: string;
  sentTime: string;
  sender: boolean;
  read: boolean;
}

interface ChatRoom {
  chatroomId: number;
  messages: Message[];
}

export const chatcontent: ChatRoom[] = [
  {
    chatroomId: 1,
    messages: [
        { messageContent: "Hello!", sentTime: "2024-06-01T10:00:00Z", sender: true, read: true },
        { messageContent: "Hi there!", sentTime: "2024-06-01T10:00:10Z", sender: false, read: true },

        { messageContent: "How are you today?", sentTime: "2024-06-01T10:00:20Z", sender: true, read: true },
        { messageContent: "I'm doing well, thanks!", sentTime: "2024-06-01T10:00:35Z", sender: false, read: true },

        { messageContent: "Are you working on something interesting?", sentTime: "2024-06-01T10:00:50Z", sender: true, read: true },
        { messageContent: "Yes, I'm building a chat UI with React.", sentTime: "2024-06-01T10:01:05Z", sender: false, read: true },

        { messageContent: "That sounds cool!", sentTime: "2024-06-01T10:01:20Z", sender: true, read: true },
        { messageContent: "It's mostly for practice.", sentTime: "2024-06-01T10:01:35Z", sender: true, read: true },

        { messageContent: "Nice! Are you using any library?", sentTime: "2024-06-01T10:01:50Z", sender: false, read: false },
        { messageContent: "Yes, I'm trying Material UI for some components.", sentTime: "2024-06-01T10:02:05Z", sender: true, read: true },

        { messageContent: "Good choice 👍", sentTime: "2024-06-01T10:02:20Z", sender: false, read: false },
        { messageContent: "Thanks! I'm also practicing React hooks.", sentTime: "2024-06-01T10:02:35Z", sender: true, read: true },

        { messageContent: "Great way to learn.", sentTime: "2024-06-01T10:02:50Z", sender: false, read: false },
        { messageContent: "I'll show you the result later.", sentTime: "2024-06-01T10:03:05Z", sender: true, read: true }
    ]
  },
  
  {
    chatroomId: 2,
    messages: [
      { messageContent: "Are you free today?", sentTime: "2024-06-02T09:00:00Z", sender: false, read: true },
      { messageContent: "Yes, what's up?", sentTime: "2024-06-02T09:00:15Z", sender: true, read: true }
    ]
  },
  {
    chatroomId: 3,
    messages: [
      { messageContent: "Did you see the news?", sentTime: "2024-06-03T08:10:00Z", sender: false, read: true },
      { messageContent: "Not yet!", sentTime: "2024-06-03T08:10:30Z", sender: true, read: true }
    ]
  },
  {
    chatroomId: 4,
    messages: [
      { messageContent: "Let's meet tomorrow.", sentTime: "2024-06-04T11:00:00Z", sender: true, read: true },
      { messageContent: "Sure 👍", sentTime: "2024-06-04T11:01:00Z", sender: false, read: true }
    ]
  },
  {
    chatroomId: 5,
    messages: [
      { messageContent: "Project update?", sentTime: "2024-06-05T13:00:00Z", sender: false, read: true },
      { messageContent: "Working on it now.", sentTime: "2024-06-05T13:00:30Z", sender: true, read: true }
    ]
  },
  {
    chatroomId: 6,
    messages: [
      { messageContent: "Lunch today?", sentTime: "2024-06-06T12:00:00Z", sender: true, read: true },
      { messageContent: "Sounds good!", sentTime: "2024-06-06T12:00:20Z", sender: false, read: true }
    ]
  },
  {
    chatroomId: 7,
    messages: [
      { messageContent: "Game tonight?", sentTime: "2024-06-07T19:00:00Z", sender: false, read: true },
      { messageContent: "I'm in!", sentTime: "2024-06-07T19:00:40Z", sender: true, read: true }
    ]
  },
  {
    chatroomId: 8,
    messages: [
      { messageContent: "How's your day?", sentTime: "2024-06-08T15:00:00Z", sender: true, read: true },
      { messageContent: "Pretty busy 😅", sentTime: "2024-06-08T15:00:30Z", sender: false, read: true }
    ]
  },
  {
    chatroomId: 9,
    messages: [
      { messageContent: "Send me the file.", sentTime: "2024-06-09T09:20:00Z", sender: false, read: true },
      { messageContent: "Just sent it.", sentTime: "2024-06-09T09:21:00Z", sender: true, read: true }
    ]
  },
  {
    chatroomId: 10,
    messages: [
      { messageContent: "Weekend plans?", sentTime: "2024-06-10T18:00:00Z", sender: true, read: true },
      { messageContent: "Going hiking!", sentTime: "2024-06-10T18:01:10Z", sender: false, read: false }
    ]
  }
];