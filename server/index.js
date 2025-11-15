// server/index.js
const express = require('express');
const http = require('http');
const { v4: uuidv4 } = require('uuid');
const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 4000;

// In-memory global action history (ordered)
let actionStack = []; // each action: { id, userId, type, color, width, points, compositeOp, ts }
let redoStack = [];
let onlineUsers = {}; // socketId -> { userId, name, color }

io.on('connection', socket => {
  console.log('connect', socket.id);
  // client should send "join" with user info
  socket.on('join', (user) => {
    onlineUsers[socket.id] = { ...user, socketId: socket.id };
    // Send full history so new client can replay
    socket.emit('history', actionStack);
    // Inform others
    io.emit('users', Object.values(onlineUsers));
  });

  // Receive a new action from client and broadcast it
  socket.on('action', (action) => {
    // assign id & timestamp if not present
    if (!action.id) action.id = uuidv4();
    action.ts = Date.now();
    actionStack.push(action);
    // clear redoStack on new action
    redoStack = [];
    // broadcast to others (and back to origin so origin's UI can mark persisted)
    io.emit('action', action);
  });

  // cursor updates
  socket.on('cursor', (cursor) => {
    // attach socket user info
    const u = onlineUsers[socket.id] || {};
    io.emit('cursor', { ...cursor, userId: u.userId, color: u.color });
  });

  // Undo (global): server pops last action and broadcasts removal
  socket.on('undo', () => {
    if (actionStack.length === 0) return;
    const action = actionStack.pop();
    redoStack.push(action);
    io.emit('removeAction', { id: action.id });
  });

  // Redo (global)
  socket.on('redo', () => {
    if (redoStack.length === 0) return;
    const action = redoStack.pop();
    actionStack.push(action);
    io.emit('action', action);
  });

  socket.on('requestHistory', () => {
    socket.emit('history', actionStack);
  });

  socket.on('disconnect', () => {
    delete onlineUsers[socket.id];
    io.emit('users', Object.values(onlineUsers));
    console.log('disconnect', socket.id);
  });
});

server.listen(PORT, () => console.log('server running on', PORT));
