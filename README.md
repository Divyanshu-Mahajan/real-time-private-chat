# Real-Time Chat

A simple real-time private chat app built with React, Vite, Node.js, Express, and Socket.IO.

## Overview

This project is split into two apps:

- `client` contains the React frontend.
- `server` contains the Express and Socket.IO backend.

Users can join with a display name, see other connected users, and send private messages in real time.

## Features

- Join the app with a display name
- View currently connected users
- Start one-to-one private conversations
- Receive messages instantly with Socket.IO
- Clean chat UI with conversation-based routing

## Tech Stack

- React
- Vite
- React Router
- Socket.IO Client
- Node.js
- Express
- Socket.IO
- dotenv

## Project Structure

```text
real-time-chat/
|-- client/
|   |-- src/
|   |   |-- components/
|   |   `-- socket/
|   |-- .env.example
|   `-- package.json
|-- server/
|   |-- src/
|   |   |-- socket/
|   |   `-- store/
|   |-- .env.example
|   `-- package.json
|-- .gitignore
`-- README.md
```

## Environment Variables

Create local `.env` files from the examples below.

### Client

File: `client/.env`

```env
VITE_SERVER_URL=http://localhost:3000
```

### Server

File: `server/.env`

```env
PORT=3000
```

## Getting Started

### 1. Install dependencies

In one terminal:

```bash
cd server
npm install
```

In another terminal:

```bash
cd client
npm install
```

### 2. Add environment files

Create these files:

- `client/.env`
- `server/.env`

You can copy the values from:

- `client/.env.example`
- `server/.env.example`

### 3. Start the backend

```bash
cd server
npm run dev
```

### 4. Start the frontend

```bash
cd client
npm run dev
```

Then open the Vite app in your browser, usually at `http://localhost:5173`.

## Socket Events

### Client to server

- `join`: register the current socket with a display name
- `get_users`: request the latest connected user list
- `private_message`: send a private message to another socket

### Server to client

- `user_list`: broadcast the connected users
- `receive_private_message`: deliver a private message to the sender and receiver

## How It Works

- When a user joins, the server stores their `socket.id` and display name in memory.
- The server broadcasts the live user list to every connected client.
- Selecting a user opens a conversation route like `/chat/:userId`.
- Sending a message emits a private Socket.IO event to the target socket.
- Messages are grouped on the client by conversation id.

## Current Limitations

- User data is stored in memory only, so restarting the server clears active users.
- Messages are not persisted to a database.
- There is no authentication yet.
- This app is intended for learning and local development.

## Available Scripts

### Server

```bash
npm run start
npm run dev
```

### Client

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Future Improvements

- Add persistent message storage
- Add authentication and protected sessions
- Show typing indicators
- Add online/offline presence states
- Improve error handling and validation

## Author

Divyanshu Mahajan
