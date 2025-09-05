import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  LogOut,
  User,
  MessageCircle,
  Image,
  FileText,
} from "lucide-react";
import { useAppSelector } from "@/hooks/useAppSelector";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import {
  setActiveChat,
  addMessage,
  setSearchQuery,
} from "@/store/slices/chatSlice";
import { clearUser } from "@/store/slices/authSlice";
import { setActiveSection, setFileUploadOpen } from "@/store/slices/uiSlice";
import { Link, useNavigate } from "react-router-dom";

const Chat = () => {
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { user } = useAppSelector((state) => state.auth);
  const { friends, messages, activeChat, searchQuery } = useAppSelector(
    (state) => state.chat
  );
  const { activeSection } = useAppSelector((state) => state.ui);

  const activeFriend = friends.find((f) => f.id === activeChat);
  const filteredFriends = friends.filter((friend) =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeChat || !user) return;

    const newMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      receiverId: activeChat,
      content: messageInput.trim(),
      type: "text" as const,
      timestamp: new Date(),
      isRead: false,
    };

    dispatch(addMessage(newMessage));
    setMessageInput("");
  };

  const handleLogout = () => {
    dispatch(clearUser());
    navigate("/");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-success";
      case "away":
        return "bg-warning";
      default:
        return "bg-muted-foreground";
    }
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-border bg-card/30 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold bg-gradient-primary bg-clip-text text-transparent">
                zChat
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/profile")}
                className="hover:bg-secondary/50"
              >
                <User className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch(setActiveSection("stories"))}
                className={
                  activeSection === "stories"
                    ? "bg-secondary"
                    : "hover:bg-secondary/50"
                }
              >
                <Image className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="hover:bg-destructive/20 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search friends..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="pl-10 bg-background/50 border-border/50 focus:bg-background transition-smooth"
            />
          </div>
        </div>

        {/* Friends List */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-2">
            {filteredFriends.map((friend) => (
              <Card
                key={friend.id}
                className={`p-3 cursor-pointer transition-smooth hover:bg-secondary/50 ${
                  activeChat === friend.id
                    ? "bg-secondary shadow-glow"
                    : "bg-card/50"
                }`}
                onClick={() => dispatch(setActiveChat(friend.id))}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-gradient-primary text-white text-lg">
                        {friend.avatar || friend.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${getStatusColor(
                        friend.status
                      )}`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold truncate">{friend.name}</p>
                      <Badge
                        variant="secondary"
                        className={`text-xs capitalize ${
                          friend.status === "online"
                            ? "bg-success/20 text-success"
                            : friend.status === "away"
                            ? "bg-warning/20 text-warning"
                            : "bg-muted/20 text-muted-foreground"
                        }`}
                      >
                        {friend.status}
                      </Badge>
                    </div>
                    {friend.lastMessage && (
                      <p className="text-sm text-muted-foreground truncate mt-1">
                        {friend.lastMessage}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border bg-card/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-gradient-primary text-white">
                      {activeFriend?.avatar || activeFriend?.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{activeFriend?.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {activeFriend?.status}
                    </p>
                  </div>
                </div>

                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages
                  .filter(
                    (msg) =>
                      (msg.senderId === user.id &&
                        msg.receiverId === activeChat) ||
                      (msg.senderId === activeChat &&
                        msg.receiverId === user.id)
                  )
                  .map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderId === user.id
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`${
                          message.senderId === user.id
                            ? "chat-bubble-sent"
                            : "chat-bubble-received"
                        }`}
                      >
                        <p className="break-words">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(message.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-border bg-card/30">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch(setFileUploadOpen(true))}
                  className="hover:bg-secondary/50"
                >
                  <Paperclip className="h-4 w-4" />
                </Button>

                <div className="flex-1 flex items-center gap-2 bg-background border border-border rounded-lg px-4 py-2">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="border-0 bg-transparent p-0 focus-visible:ring-0"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto hover:bg-transparent"
                  >
                    <Smile className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>

                <Button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow"
                  size="sm"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-card/20">
            <div className="text-center">
              <MessageCircle className="h-20 w-20 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-2xl font-semibold mb-2">Welcome to zChat</h3>
              <p className="text-muted-foreground max-w-md">
                Select a friend from the sidebar to start a conversation or
                search for new friends to connect with.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
