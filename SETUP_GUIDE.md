# ChatGPT API Project Setup & Usage Guide

## Project Structure

```
nvidia-project/
├── Server/                 # ChatGPT API server
│   ├── app.js             # Express server with API endpoints
│   ├── package.json       # Server dependencies
│   ├── .env.example       # Environment template
│   └── API_GUIDE.md       # Detailed API documentation
│
└── Client/                 # React + Vite frontend
    ├── src/
    │   ├── ChatComponent.jsx
    │   ├── ChatComponent.css
    │   └── main.jsx
    └── package.json
```

---

## Server Setup

### 1. Install Dependencies

```bash
cd Server
npm install
```

### 2. Configure Environment

Create a `.env` file in the Server folder:

```
PORT=5000
NVIDIA_API_KEY=your-nvidia-api-key-here
```

Get your NVIDIA API key from: https://build.nvidia.com/

### 3. Start the Server

```bash
node app.js
```

Expected output:

```
✨ ChatGPT API Server running on http://localhost:5000
📡 POST /api/chat - Send a chat message
📖 GET /api/conversation/:id - Get conversation history
🗑️  DELETE /api/conversation/:id - Clear conversation
```

---

## Client Setup

### 1. Install Dependencies

```bash
cd Client
npm install
```

### 2. Update Main Component

Open `src/main.jsx` and import the ChatComponent:

```javascript
import "./index.css";
import App from "./App.jsx";
import ReactDOM from "react-dom/client";
import ChatComponent from "./ChatComponent";

ReactDOM.createRoot(document.getElementById("root")).render(<ChatComponent />);
```

Or update `App.jsx`:

```javascript
import ChatComponent from "./ChatComponent";

function App() {
  return <ChatComponent />;
}

export default App;
```

### 3. Start Development Server

```bash
npm run dev
```

This will start the Vite dev server (usually on `http://localhost:5173`)

---

## API Endpoints Reference

### Send a Chat Message

```
POST http://localhost:5000/api/chat
```

**Request:**

```json
{
  "message": "What is AI?",
  "conversationId": "chat_123"
}
```

**Response:**

```json
{
  "success": true,
  "conversationId": "chat_123",
  "message": "What is AI?",
  "response": "Artificial Intelligence (AI) is...",
  "history": [
    { "role": "user", "content": "What is AI?" },
    { "role": "assistant", "content": "Artificial Intelligence..." }
  ]
}
```

### Get Conversation History

```
GET http://localhost:5000/api/conversation/:conversationId
```

### Clear Conversation

```
DELETE http://localhost:5000/api/conversation/:conversationId
```

### Health Check

```
GET http://localhost:5000/api/health
```

---

## Features Implemented

✅ **Full-featured Chat API**

- Multi-turn conversations with history
- Conversation management (create, retrieve, delete)
- NVIDIA AI model integration
- Proper error handling

✅ **React Chat Component**

- Beautiful, responsive UI
- Real-time message streaming
- Loading states with typing animation
- Auto-scroll to latest messages
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)

✅ **Production Ready**

- CORS enabled for cross-origin requests
- Environment variable configuration
- Express middleware setup
- Error responses with details

---

## Testing the API with cURL

### Send a message

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "conversationId": "test123"}'
```

### Get history

```bash
curl http://localhost:5000/api/conversation/test123
```

### Clear conversation

```bash
curl -X DELETE http://localhost:5000/api/conversation/test123
```

### Health check

```bash
curl http://localhost:5000/api/health
```

---

## Common Issues & Solutions

### "Cannot POST /api/chat"

- Make sure server is running on port 5000
- Check that API_BASE in ChatComponent matches your server URL

### "NVIDIA_API_KEY is invalid"

- Verify your API key in `.env` is correct and not expired
- Check key is from https://build.nvidia.com/

### CORS Errors

- Server has CORS enabled for all origins
- Make sure both server and client are running
- Check browser console for specific error

### Messages not sending

- Check Network tab in browser DevTools
- Ensure server is responding with 200 status
- Look at server console for error details

---

## Customization

### Change AI Model

Edit `Server/app.js` line with:

```javascript
model: "qwen/qwen3.5-122b-a10b",
```

Available NVIDIA models:

- `qwen/qwen2.5-72b`
- `qwen/qwen3.5-122b-a10b`
- Other models from NVIDIA catalog

### Adjust Response Settings

In `Server/app.js`:

```javascript
const payload = {
  model: "...",
  max_tokens: 2048, // Response length
  temperature: 0.6, // Creativity (0-1)
  top_p: 0.95, // Diversity
};
```

### Customize UI

Edit `Client/src/ChatComponent.css` for styling changes

---

## Deployment

### Deploy Server (Heroku example)

```bash
cd Server
git push heroku main
```

### Deploy Client (Vercel example)

```bash
cd Client
npm run build
# Deploy 'dist' folder to Vercel
```

Remember to update `API_BASE` in ChatComponent to your server URL.

---

## Next Steps

- [ ] Add user authentication
- [ ] Implement conversation persistence (database)
- [ ] Add file upload support
- [ ] Implement rate limiting
- [ ] Add message search functionality
- [ ] Create admin dashboard for analytics

---

**Need help?** Check [API_GUIDE.md](./Server/API_GUIDE.md) for detailed API documentation.
