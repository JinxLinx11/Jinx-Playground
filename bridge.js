const dgram = require('dgram');
const WebSocket = require('ws');

const UDP_PORT = 4242;
const WS_PORT = 4243;

console.log("🚀 Jinx Hand Tracking Bridge Starting...");

// UDP Server (from Python)
const udpServer = dgram.createSocket('udp4');

udpServer.on('message', (msg, rinfo) => {
  try {
    const data = JSON.parse(msg.toString());
    // console.log("Received hand data:", data); // Uncomment for debug

    // Forward to all connected games
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  } catch (e) {
    console.error("Failed to parse UDP data");
  }
});

udpServer.bind(UDP_PORT);
console.log(`✅ UDP listening on port ${UDP_PORT}`);

// WebSocket Server
const wss = new WebSocket.Server({ port: WS_PORT });

wss.on('connection', (ws) => {
  console.log("🎮 Game connected to bridge!");
  
  ws.send(JSON.stringify({ status: "connected" }));
});

wss.on('error', (err) => {
  console.error("WebSocket Error:", err);
});

console.log(`✅ WebSocket ready on ws://localhost:${WS_PORT}`);