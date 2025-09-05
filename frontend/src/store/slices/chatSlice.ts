import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'image' | 'file';
  timestamp: Date;
  isRead: boolean;
}

interface Friend {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline' | 'away';
  lastMessage?: string;
  lastSeen?: Date;
}

interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  type: 'text' | 'image';
  timestamp: Date;
  views: string[];
}

interface ChatState {
  friends: Friend[];
  messages: Message[];
  activeChat: string | null;
  stories: Story[];
  searchQuery: string;
}

const initialState: ChatState = {
  friends: [
    {
      id: '1',
      name: 'Alex Johnson',
      status: 'online',
      lastMessage: 'Hey, how are you doing?',
      avatar: '👨‍💻',
    },
    {
      id: '2', 
      name: 'Sarah Wilson',
      status: 'away',
      lastMessage: 'Thanks for the help!',
      avatar: '👩‍🎨',
    },
    {
      id: '3',
      name: 'Mike Brown',
      status: 'offline',
      lastMessage: 'See you tomorrow',
      avatar: '👨‍🚀',
    },
  ],
  messages: [],
  activeChat: null,
  stories: [
    {
      id: '1',
      userId: '1',
      userName: 'Alex Johnson',
      userAvatar: '👨‍💻',
      content: 'Working on a new project! 🚀',
      type: 'text',
      timestamp: new Date(),
      views: [],
    },
    {
      id: '2',
      userId: '2',
      userName: 'Sarah Wilson',
      userAvatar: '👩‍🎨',
      content: 'Beautiful sunset today 🌅',
      type: 'text',
      timestamp: new Date(),
      views: [],
    },
  ],
  searchQuery: '',
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setActiveChat: (state, action: PayloadAction<string>) => {
      state.activeChat = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    addStory: (state, action: PayloadAction<Story>) => {
      state.stories.unshift(action.payload);
    },
    updateFriendStatus: (state, action: PayloadAction<{ id: string; status: Friend['status'] }>) => {
      const friend = state.friends.find(f => f.id === action.payload.id);
      if (friend) {
        friend.status = action.payload.status;
      }
    },
  },
});

export const {
  setActiveChat,
  addMessage,
  setMessages,
  setSearchQuery,
  addStory,
  updateFriendStatus,
} = chatSlice.actions;
export default chatSlice.reducer;