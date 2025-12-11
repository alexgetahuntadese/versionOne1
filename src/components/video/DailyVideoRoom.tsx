import { useEffect, useRef, useState } from "react";
import DailyIframe, { DailyCall } from "@daily-co/daily-js";
import { Button } from "@/components/ui/button";
import { PhoneOff, Loader2 } from "lucide-react";

interface DailyVideoRoomProps {
  roomName: string;
  userName: string;
  onLeave: () => void;
}

export default function DailyVideoRoom({ roomName, userName, onLeave }: DailyVideoRoomProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callRef = useRef<DailyCall | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!roomName || !containerRef.current) return;

    let mounted = true;

    async function joinRoom() {
      try {
        setIsLoading(true);
        setError(null);

        // Get token from edge function
        const response = await fetch(
          `https://inrscavonzaqqjbvawtd.supabase.co/functions/v1/daily-token`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ roomName, userName }),
          }
        );

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Failed to get room token");
        }

        const { token, url } = await response.json();

        if (!mounted || !containerRef.current) return;

        // Create and join the call
        const callFrame = DailyIframe.createFrame(containerRef.current, {
          showLeaveButton: false,
          iframeStyle: {
            width: "100%",
            height: "100%",
            border: "0",
            borderRadius: "12px",
          },
        });

        callRef.current = callFrame;

        callFrame.on("left-meeting", () => {
          if (mounted) onLeave();
        });

        await callFrame.join({ url, token });
        
        if (mounted) setIsLoading(false);
      } catch (err) {
        console.error("Daily join error:", err);
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to join room");
          setIsLoading(false);
        }
      }
    }

    joinRoom();

    return () => {
      mounted = false;
      if (callRef.current) {
        callRef.current.destroy();
        callRef.current = null;
      }
    };
  }, [roomName, userName, onLeave]);

  const handleLeave = async () => {
    if (callRef.current) {
      await callRef.current.leave();
      callRef.current.destroy();
      callRef.current = null;
    }
    onLeave();
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
        <div className="text-destructive text-lg font-medium">Failed to join room</div>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={onLeave} variant="outline">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Joining {roomName}...</p>
          </div>
        </div>
      )}
      
      <div ref={containerRef} className="w-full h-full" />
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
        <Button 
          onClick={handleLeave}
          variant="destructive"
          size="lg"
          className="shadow-lg"
        >
          <PhoneOff className="mr-2 h-5 w-5" />
          Leave Room
        </Button>
      </div>
    </div>
  );
}
