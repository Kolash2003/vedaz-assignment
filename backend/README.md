# Vedaz Chat Backend

A real-time chat application backend server built using Express and Socket.io.

## Project Structure

```
backend/
├── package.json
├── server.js
├── messages.json
├── controllers/
│   ├── messageController.js
│   ├── socketController.js
│   └── userController.js
├── services/
│   ├── messageService.js
│   └── userService.js
├── routes/
│   └── apiRoutes.js
├── errors/
│   └── AppError.js
├── repositories/
│   ├── messageRepository.js
│   └── userRepository.js
└── utils/
    └── colors.js
```

## Setup & Running

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run in development mode (with nodemon):
   ```bash
   npm run dev
   ```

3. Run in production mode:
   ```bash
   npm start
   ```

The backend server runs on port 5000.

## REST API Endpoints

- `GET /api/users`: Returns a list of all currently connected users.
- `GET /api/history`: Returns the list of last 100 chat messages.

## Socket.io Websocket Integration

The server orchestrates real-time events over socket connection streams:

```mermaid
sequenceDiagram
    participant Client as React Client (Frontend)
    participant Server as Socket.io Server (Backend)
    
    Client->>Server: socket.emit('join', { username })
    Server-->>Client: socket.emit('init', { currentUser, history })
    Server-->>all Clients: io.emit('user-list', activeUsers)
    Server-->>all Clients: io.emit('system-message', "Joined Chat")
    
    Client->>Server: socket.emit('typing')
    Server-->>other Clients: socket.broadcast.emit('typing', user)
    
    Client->>Server: socket.emit('message', { text })
    Server-->>all Clients: io.emit('message', newMessage)
    
    Client->>Server: socket.disconnect()
    Server-->>all Clients: io.emit('user-list', activeUsers)
    Server-->>all Clients: io.emit('system-message', "Left Chat")
```

### Event Schema

| Event Name | Sender | Payload | Description |
| :--- | :--- | :--- | :--- |
| `join` | Client | `{ username }` | Logs a user in, auto-generates a color theme, and updates list |
| `init` | Server | `{ currentUser, history }` | Sends configuration and initial message history |
| `user-list` | Server | `Array<User>` | Propagates updated online user lists |
| `message` | Bidirectional | `{ text }` / `{ id, text, sender, timestamp }` | Dispatches new messages |
| `system-message` | Server | `{ id, text, timestamp, type }` | Informs room of joins/leaves |
| `typing` / `stop-typing` | Bidirectional | `void` / `User` | Signals user composition state |
