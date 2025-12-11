import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const DAILY_API_BASE = "https://api.daily.co/v1";

async function ensureRoom(roomName: string, apiKey: string): Promise<string> {
  const roomUrl = `${DAILY_API_BASE}/rooms/${encodeURIComponent(roomName)}`;

  // Try GET room
  const getRes = await fetch(roomUrl, {
    headers: { Authorization: `Bearer ${apiKey}` }
  });

  if (getRes.ok) {
    const data = await getRes.json();
    console.log(`Room ${roomName} already exists`);
    return data.url as string;
  }

  // If not found, create it
  console.log(`Creating room ${roomName}`);
  const createRes = await fetch(`${DAILY_API_BASE}/rooms`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ 
      name: roomName,
      properties: {
        enable_chat: true,
        enable_screenshare: true,
        start_video_off: false,
        start_audio_off: false,
      }
    })
  });

  if (!createRes.ok) {
    const txt = await createRes.text();
    console.error(`Failed to create room: ${createRes.status} ${txt}`);
    throw new Error(`Failed to create room: ${createRes.status} ${txt}`);
  }

  const payload = await createRes.json();
  console.log(`Room ${roomName} created successfully`);
  return payload.url as string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('DAILY_API_KEY');
    if (!apiKey) {
      console.error("DAILY_API_KEY not configured");
      return new Response(
        JSON.stringify({ error: "DAILY_API_KEY not configured on server" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { roomName, userName } = await req.json();
    
    if (!roomName) {
      return new Response(
        JSON.stringify({ error: "roomName is required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Sanitize room name (only alphanumeric and hyphens)
    const sanitizedRoomName = roomName.replace(/[^a-zA-Z0-9-]/g, '-').toLowerCase();
    
    console.log(`Processing request for room: ${sanitizedRoomName}, user: ${userName}`);

    // Ensure the room exists (create if missing)
    const roomUrl = await ensureRoom(sanitizedRoomName, apiKey);

    // Create meeting token
    const tokenRes = await fetch(`${DAILY_API_BASE}/meeting-tokens`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        properties: {
          room_name: sanitizedRoomName,
          user_name: userName || "Guest",
          enable_screenshare: true,
          start_video_off: false,
          start_audio_off: false,
        }
      })
    });

    if (!tokenRes.ok) {
      const txt = await tokenRes.text();
      console.error(`Failed to create token: ${tokenRes.status} ${txt}`);
      return new Response(
        JSON.stringify({ error: `Failed to create token: ${tokenRes.status}` }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const tokenJson = await tokenRes.json();
    console.log(`Token created successfully for room ${sanitizedRoomName}`);

    return new Response(
      JSON.stringify({ 
        token: tokenJson.token, 
        url: roomUrl,
        roomName: sanitizedRoomName
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error("Daily token error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
