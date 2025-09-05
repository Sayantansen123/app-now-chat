import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Plus, 
  Heart, 
  MessageCircle as MessageIcon, 
  Share, 
  MoreVertical,
  Camera,
  Type,
  Image,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { addStory } from '@/store/slices/chatSlice';

const Stories = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newStory, setNewStory] = useState('');
  const [storyType, setStoryType] = useState<'text' | 'image'>('text');
  
  const { user } = useAppSelector((state) => state.auth);
  const { stories } = useAppSelector((state) => state.chat);
  const dispatch = useAppDispatch();

  const handleCreateStory = () => {
    if (!newStory.trim() || !user) return;
    
    const story = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.name[0],
      content: newStory.trim(),
      type: storyType,
      timestamp: new Date(),
      views: [],
    };
    
    dispatch(addStory(story));
    setNewStory('');
    setShowCreateForm(false);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/30 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link 
            to="/chat" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Chat
          </Link>
          
          <div className="flex items-center gap-2">
            <Image className="h-5 w-5 text-primary" />
            <span className="font-semibold">Stories</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6 max-w-4xl">
        {/* Create Story Section */}
        <Card className="glass-card shadow-elegant mb-8">
          <CardContent className="p-6">
            {!showCreateForm ? (
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gradient-primary text-white">
                    {user.name[0]}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-muted-foreground border-dashed hover:bg-secondary/50 transition-smooth"
                    onClick={() => setShowCreateForm(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Share what's on your mind...
                  </Button>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/50 text-primary hover:bg-primary/10"
                    onClick={() => {
                      setStoryType('image');
                      setShowCreateForm(true);
                    }}
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Photo
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-accent/50 text-accent hover:bg-accent/10"
                    onClick={() => {
                      setStoryType('text');
                      setShowCreateForm(true);
                    }}
                  >
                    <Type className="h-4 w-4 mr-2" />
                    Text
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Create New Story</h3>
                  <Badge variant="outline" className="capitalize">
                    {storyType} story
                  </Badge>
                </div>
                
                {storyType === 'text' ? (
                  <Textarea
                    placeholder="What's happening?"
                    value={newStory}
                    onChange={(e) => setNewStory(e.target.value)}
                    className="min-h-[120px] resize-none transition-smooth focus:shadow-glow"
                    maxLength={500}
                  />
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Upload an image for your story</p>
                    <Input
                      type="file"
                      accept="image/*"
                      className="max-w-xs mx-auto"
                    />
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Story will be visible for 24 hours
                  </p>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setShowCreateForm(false);
                        setNewStory('');
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateStory}
                      disabled={!newStory.trim()}
                      className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow"
                    >
                      Share Story
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stories Feed */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Recent Stories</h2>
          
          {stories.length === 0 ? (
            <Card className="glass-card shadow-elegant">
              <CardContent className="p-12 text-center">
                <Image className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No stories yet</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Be the first to share a story! Stories are a great way to share moments with your friends.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {stories.map((story) => (
                <Card key={story.id} className="glass-card shadow-elegant hover:shadow-glow transition-smooth">
                  <CardContent className="p-6">
                    {/* Story Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-primary text-white">
                            {story.userAvatar}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div>
                          <p className="font-semibold">{story.userName}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTime(story.timestamp)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={`capitalize ${
                            story.type === 'image' ? 'border-primary/50 text-primary' : 'border-accent/50 text-accent'
                          }`}
                        >
                          {story.type}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Story Content */}
                    <div className="mb-4">
                      {story.type === 'text' ? (
                        <p className="text-lg leading-relaxed">{story.content}</p>
                      ) : (
                        <div className="bg-gradient-secondary rounded-lg p-8 text-center">
                          <Image className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground">Image: {story.content}</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Story Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                          <Heart className="h-4 w-4 mr-2" />
                          {story.views.length}
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                          <MessageIcon className="h-4 w-4 mr-2" />
                          Reply
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                          <Share className="h-4 w-4 mr-2" />
                          Share
                        </Button>
                      </div>
                      
                      <Badge variant="secondary" className="text-xs">
                        {story.views.length} views
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stories;