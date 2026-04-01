# 🤖 ChatGPT API - NVIDIA Powered

A full-stack ChatGPT-like API built with Express.js and React, powered by NVIDIA's AI models.

## 🎯 What You Get

- **Express.js REST API** with conversation management
- **React Chat UI** with beautiful, responsive design
- **NVIDIA Integration** for advanced AI models
- **Conversation History** tracking and retrieval
- **Multi-turn Support** for context-aware conversations
- **Production-ready** error handling and validation

## 📁 Project Structure

```
nvidia-project/
├── Server/              # Express API server
│   ├── app.js          # Main server file with all endpoints
│   ├── package.json    # Dependencies
│   ├── .env.example    # Environment template
│   └── API_GUIDE.md    # Detailed API documentation
│
├── Client/             # React + Vite frontend
│   ├── src/
│   │   ├── ChatComponent.jsx      # Ready-to-use chat component
│   │   ├── ChatComponent.css      # Styling
│   │   └── main.jsx               # Entry point
│   └── package.json
│
├── TEST_API.html       # Standalone API testing tool
├── SETUP_GUIDE.md      # Complete setup instructions
└── README.md           # This file
```

## ⚡ Quick Start

### 1. **Start the Server**

```bash
cd Server
npm install
```

Create `.env`:

```
PORT=5000
NVIDIA_API_KEY=your-api-key
```

```bash
node app.js
```

### 2. **Start the Client** (in another terminal)

```bash
cd Client
npm install
npm run dev
```

### 3. **Open in Browser**

- **Chat UI**: http://localhost:5173
- **API Test**: Open `TEST_API.html` in your browser
- **Server**: http://localhost:5000

## 🚀 API Endpoints

### Send a Message

```bash
POST /api/chat
```

```json
{
  "message": "What is AI?",
  "conversationId": "chat_123"
}
```

### Get Conversation

```bash
GET /api/conversation/:conversationId
```

### Clear Conversation

```bash
DELETE /api/conversation/:conversationId
```

### Health Check

```bash
GET /api/health
```

See [API_GUIDE.md](./Server/API_GUIDE.md) for detailed documentation.

## 🔧 Features

✅ Full-featured REST API
✅ Conversation persistence in memory
✅ Multi-turn conversations
✅ Error handling & validation
✅ CORS enabled
✅ React component ready to use
✅ Beautiful, responsive UI
✅ Typing animations
✅ Message auto-scroll
✅ Keyboard shortcuts (Enter to send)

## 📚 Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Complete setup & deployment guide
- [Server/API_GUIDE.md](./Server/API_GUIDE.md) - Detailed API documentation
- [TEST_API.html](./TEST_API.html) - Interactive API testing tool

## 🧪 Testing

### Option 1: Use TEST_API.html

Simply open `TEST_API.html` in your browser - no setup needed!

### Option 2: Use cURL

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "conversationId": "test123"}'
```

### Option 3: Use the React Client

```bash
cd Client && npm run dev
```

## 🔑 Getting Your NVIDIA API Key

1. Visit https://build.nvidia.com/
2. Sign up or log in
3. Generate an API key
4. Add it to your `.env` file

## 🎨 Customization

### Change AI Model

Edit `Server/app.js`:

```javascript
model: "qwen/qwen3.5-122b-a10b";
```

### Adjust Response Settings

```javascript
max_tokens: 2048,      // Response length
temperature: 0.6,      // Creativity 0-1
top_p: 0.95,          // Diversity
```

### Customize UI

Edit `Client/src/ChatComponent.css` for styling

## 🚢 Deployment

### Server (Heroku)

```bash
cd Server
git push heroku main
```

### Client (Vercel)

```bash
cd Client
npm run build
# Deploy dist/ to Vercel
```

## 📊 Architecture

```
┌─────────────────┐
│  React Client   │──────┐
├─────────────────┤      │
│  ChatComponent  │      │
│  Beautiful UI   │      │
└─────────────────┘      │
                          │  HTTP/REST (CORS)
                          │
┌─────────────────────────▼──────────┐
│    Express.js API Server           │
├────────────────────────────────────┤
│ Routes:                            │
│  ✓ POST /api/chat                 │
│  ✓ GET /api/conversation/:id      │
│  ✓ DELETE /api/conversation/:id   │
│  ✓ GET /api/health                │
└────────────────┬───────────────────┘
                 │
                 │  HTTPS
                 │
        ┌────────▼────────┐
        │  NVIDIA API     │
        │  LLM Models     │
        └─────────────────┘
```

## 🐛 Troubleshooting

### Server won't start

- Check if port 5000 is available
- Verify Node.js is installed (v18+)
- Check .env file exists and is valid

### API requests fail

- Ensure server is running (`node app.js`)
- Check NVIDIA API key is valid
- Look at server console for error details

### React client can't connect

- Verify both server and client are running
- Check API_BASE URL matches your server
- Look at browser Network tab in DevTools

### CORS errors

- Server has CORS enabled (no changes needed)
- Make sure you're using correct API_BASE URL

## 📝 Next Steps

After setup, consider adding:

- [ ] User authentication
- [ ] Database persistence (MongoDB, PostgreSQL)
- [ ] Message search
- [ ] Rate limiting
- [ ] File upload support
- [ ] Admin dashboard
- [ ] Analytics & metrics

## 📄 License

MIT

## 🤝 Support

For issues or questions:

1. Check the troubleshooting section above
2. Review [SETUP_GUIDE.md](./SETUP_GUIDE.md)
3. Check [API_GUIDE.md](./Server/API_GUIDE.md)
4. Look at server console logs

---

**Ready to chat with AI?** Start with Quick Start above! 🚀
