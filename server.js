// const http = require('http');

// const WebSocket = require('ws');

// const wss = new WebSocket.Server({
//   port: 8080,
//   host: '0.0.0.0'
// });
// console.log("WebSocket server running on ws://0.0.0.0:8080");

// wss.on('connection', ws => {
//   console.log("Client connected");

//   ws.on('message', msg => {
//     console.log("Received:", msg.toString());

  
//     wss.clients.forEach(client => {
//       if (client.readyState === WebSocket.OPEN) {
//         client.send(msg.toString());
//       }
//     });
//   });
// });

// http.createServer((req, res) => {
//   const { url } = req;

//   if (url.startsWith("/broadcast")) {
//     const message = decodeURIComponent(url.split("=")[1]);

   
//     wss.clients.forEach(client => {
//       if (client.readyState === WebSocket.OPEN) {
//         client.send(message);
//       }
//     });

//     res.end("sent");
//   }

// }).listen(8081, () => {
//   console.log("HTTP API listening on port 8081");
// });


const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;

// HTTP Server
const server = http.createServer((req, res) => {
  const { url } = req;

  if (url.startsWith('/broadcast')) {
    const message = decodeURIComponent(url.split('=')[1] || '');

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });

    res.writeHead(200);
    res.end('Message sent');
  } else {
    res.writeHead(200);
    res.end('WebSocket server running');
  }
});

// WebSocket Server (same port)
const wss = new WebSocket.Server({ server });

wss.on('connection', ws => {
  console.log('Client connected');

  ws.on('message', msg => {
    console.log('Received:', msg.toString());

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg.toString());
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
