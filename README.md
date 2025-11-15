# Real-Time Collaborative Drawing Canvas

This project is a real-time collaborative drawing application where multiple users can draw together on the same canvas. The project uses React.js on the frontend and Node.js + Express + Socket.IO on the backend.

---

## ✨ What this project does

Allows multiple users to draw at the same time

Shows drawing updates instantly

Lets users change brush color and size

Provides a Clear Canvas button

Syncs all actions in real-time using Socket.IO

--- 

## Important Links
Hosted App: https://gleaming-dango-766b79.netlify.app/
GitHub Repository: https://github.com/DeepaliRaje/FlamAssignment

---

# 🛠 Tech Stack Used
## Frontend

React.js

HTML Canvas API

Socket.IO Client

## Backend

Node.js

Express.js

Socket.IO

# 🚀 How to Run the Project
## 1. Install dependencies
### Frontend
cd client
npm install

### Backend
cd server
npm install

## 2. Start backend server
npm start

## 3. Start frontend
cd client
npm start

---

## 📂 Project Structure
client/
server/
README.md

---

## ⚙️ How it Works (Short Explanation)

When a user draws on the canvas, the stroke data is sent to the server.

The server broadcasts this data to all connected users.

Every user sees the drawing in real-time.

Clearing the canvas sends a clear event which resets the board for everyone.

---

## 🚧 Future Improvements

Add user login

Add chat feature

Add shapes (line, circle, rectangle)

Add download canvas option

Add multiple rooms

---

# 👩‍💻 Author

Deepali Raje
