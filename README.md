# 💬 Mini Chat App

A fun real-time chat application built with React and Express! 🎉

## ✨ Features

- 🎭 User selection interface
- 💬 Real-time messaging
- 🚀 Auto-refresh messages every 2 seconds
- 🎨 Clean and responsive design

## 🛠️ Tech Stack

**Frontend:**
- React 19
- Vite
- Axios

**Backend:**
- Node.js
- Express
- CORS

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your system

### Installation

1. **Clone the repository**
```bash
cd Mini_ChatApp
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

1. **Start the Backend Server** (Terminal 1)
```bash
cd backend
npm run dev
```
Server runs on: `http://localhost:5001`

2. **Start the Frontend** (Terminal 2)
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:5173`

3. **Open your browser** and visit `http://localhost:5173`

## 📡 API Endpoints

### Users
- `GET /users` - Get all users
- `POST /users` - Add new user
  ```json
  { "name": "USERNAME" }
  ```

### Messages
- `GET /messages` - Get all messages
- `POST /messages` - Send a message
  ```json
  { "user": "USERNAME", "message": "Your message" }
  ```

## 🎮 Usage

1. Select a user from the user selection page
2. Start chatting! Type your message and hit the 🚀 button
3. Messages auto-refresh every 2 seconds
4. Click ← to go back to user selection

## 🎨 Adding New Users

**Method 1: Via API**
```bash
curl -X POST http://localhost:5001/users \
  -H "Content-Type: application/json" \
  -d '{"name": "NEWUSER"}'
```

**Method 2: Edit backend/index.js**
```javascript
let Users = [
    {"id": 1, "name": "TRUSHAR"},
    {"id": 8, "name": "YOURNAME"}, // Add here
]
```

## 🤝 Contributing

Feel free to fork and improve! Pull requests are welcome! 🎉

---
