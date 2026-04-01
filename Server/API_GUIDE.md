## ChatGPT API Server

A ChatGPT-like API server powered by NVIDIA's API with conversation history tracking.

### Features

- 💬 Chat endpoint with conversation history
- 🔄 Multi-turn conversations
- 📊 Data endpoints for retrieving conversation history
- 🧹 Conversation management
- ✅ Health check endpoint

### Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment:**
   Copy `.env.example` to `.env` and add your NVIDIA API key:

   ```
   PORT=5000
   NVIDIA_API_KEY=your-api-key-here
   ```

3. **Start the server:**
   ```bash
   node app.js
   ```

The server will run on `http://localhost:5000`

---

### API Endpoints

#### 1. Send a Chat Message

**POST** `/api/chat`

**Request:**

```json
{
  "message": "What is machine learning?",
  "userId": "user123",
  "conversationId": "conv123"
}
```

**Response:**

```json
{
  "success": true,
  "conversationId": "conv123",
  "message": "What is machine learning?",
  "response": "Machine learning is a subset of artificial intelligence...",
  "history": [
    { "role": "user", "content": "What is machine learning?" },
    { "role": "assistant", "content": "Machine learning is..." }
  ]
}
```

#### 2. Get Conversation History

**GET** `/api/conversation/:conversationId`

**Response:**

```json
{
  "success": true,
  "conversationId": "conv123",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

#### 3. Clear Conversation

**DELETE** `/api/conversation/:conversationId`

**Response:**

```json
{
  "success": true,
  "message": "Conversation cleared"
}
```

#### 4. Health Check

**GET** `/api/health`

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2026-04-01T12:00:00.000Z"
}
```

---

### Example Usage with cURL

```bash
# Send a chat message
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello! How are you?",
    "userId": "user123"
  }'

# Get conversation history
curl http://localhost:5000/api/conversation/user123

# Clear conversation
curl -X DELETE http://localhost:5000/api/conversation/user123

# Check server health
curl http://localhost:5000/api/health
```

---

### Example Usage with JavaScript/Fetch

```javascript
// Send a chat message
async function sendMessage(message, conversationId = "default") {
  const response = await fetch("http://localhost:5000/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, conversationId }),
  });
  return await response.json();
}

// Get conversation history
async function getHistory(conversationId) {
  const response = await fetch(
    `http://localhost:5000/api/conversation/${conversationId}`,
  );
  return await response.json();
}

// Use it
const result = await sendMessage("What is AI?");
console.log(result.response);
```

---

### Configuration

Edit `app.js` to customize:

- **Model**: Change `qwen/qwen3.5-122b-a10b` to another NVIDIA model
- **Temperature**: Adjust response creativity (0.0 - 1.0)
- **max_tokens**: Limit response length
- **top_p**: Control response diversity
