import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Video, Users, Plus } from "lucide-react";
import DailyVideoRoom from "@/components/video/DailyVideoRoom";

const SUGGESTED_ROOMS = [
  { name: "math-study-group", label: "Math Study Group", description: "Collaborate on math problems" },
  { name: "science-lab", label: "Science Lab", description: "Discuss science experiments" },
  { name: "english-practice", label: "English Practice", description: "Practice English speaking" },
  { name: "general-tutoring", label: "General Tutoring", description: "Get help on any subject" },
];

export default function StudyRoomsPage() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [roomName, setRoomName] = useState("");
  const [activeRoom, setActiveRoom] = useState<string | null>(null);
  const [customRoom, setCustomRoom] = useState("");

  const handleJoinRoom = (room: string) => {
    if (!userName.trim()) {
      return;
    }
    setActiveRoom(room);
  };

  const handleLeaveRoom = () => {
    setActiveRoom(null);
  };

  if (activeRoom) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        <div className="h-screen p-4">
          <DailyVideoRoom
            roomName={activeRoom}
            userName={userName}
            onLeave={handleLeaveRoom}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-4">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="text-white/80 hover:text-white hover:bg-white/10 mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Video className="h-10 w-10 text-purple-400" />
            Study Rooms
          </h1>
          <p className="text-purple-200">Join a video study room and learn together</p>
        </div>

        {/* User Name Input */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Your Name</CardTitle>
            <CardDescription className="text-purple-200">
              Enter your name to join a study room
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="Enter your name..."
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
            />
          </CardContent>
        </Card>

        {/* Suggested Rooms */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-400" />
            Available Rooms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SUGGESTED_ROOMS.map((room) => (
              <Card 
                key={room.name}
                className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all cursor-pointer"
                onClick={() => {
                  if (userName.trim()) {
                    handleJoinRoom(room.name);
                  }
                }}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-lg">{room.label}</CardTitle>
                  <CardDescription className="text-purple-200">{room.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    disabled={!userName.trim()}
                  >
                    <Video className="mr-2 h-4 w-4" />
                    Join Room
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Custom Room */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Plus className="h-5 w-5 text-green-400" />
              Create or Join Custom Room
            </CardTitle>
            <CardDescription className="text-purple-200">
              Enter a room name to create or join an existing room
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-3">
            <Input
              placeholder="Enter room name..."
              value={customRoom}
              onChange={(e) => setCustomRoom(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
            />
            <Button 
              onClick={() => handleJoinRoom(customRoom)}
              disabled={!userName.trim() || !customRoom.trim()}
              className="bg-green-600 hover:bg-green-700 whitespace-nowrap"
            >
              <Video className="mr-2 h-4 w-4" />
              Join
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
