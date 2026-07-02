# Vedaz Chat Frontend

A real-time chat client built using React, Vite, and Vanilla CSS with a responsive glassmorphic UI design.

## Project Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── assets/
    └── components/
        ├── ChatHeader.jsx
        ├── LoginCard.jsx
        ├── MessageInput.jsx
        ├── MessageList.jsx
        └── Sidebar.jsx
```

## Setup & Running

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run local dev server:
   ```bash
   npm run dev
   ```

3. Build production bundle:
   ```bash
   npm run build
   ```

The local development server runs on port 5173.

## Components Breakdown

- `LoginCard`: Renders the screen input for users to register their username.
- `Sidebar`: Lists all online members and displays current active user info and logout actions.
- `ChatHeader`: Showcases connection state and includes toggles for mobile view.
- `MessageList`: Coordinates incoming/outgoing bubble components, timestamps, and typing alerts.
- `MessageInput`: Custom chat input form with send button and auto-typing notifications.

## Socket.io Websocket Client Integration

The client establishes a stateful WebSocket connection to `http://localhost:5000` via `socket.io-client`.

### State Sync Hooks Lifecycle

```mermaid
sequenceDiagram
    participant React as React App State
    participant Sockets as Socket.io Client
    participant Server as Socket.io Server
    
    React->>Sockets: socket.connect()
    React->>Sockets: socket.emit('join', { username })
    Server-->>Sockets: 'init' data
    Sockets->>React: setCurrentUser() & setMessages()
    Server-->>Sockets: 'user-list' updates
    Sockets->>React: setUsers()
    Server-->>Sockets: 'message' events
    Sockets->>React: setMessages(prev => [...prev, newMsg])
```

- **Connection Tracking**: Synchronizes UI indicators based on `connect` and `disconnect` signals.
- **Typing Indicator Timeout**: Fires `typing` event on keystroke and schedules a 2-second timeout to emit `stop-typing` when typing stops.
- **Auto Scroll Alignment**: React ref hooks automatically bring the viewport to the base of the list smoothly when message updates occur.
