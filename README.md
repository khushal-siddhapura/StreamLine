# StreamLine Chat Application

A modern, real-time chat application built with React and Node.js featuring a clean, responsive design and real-time messaging capabilities.

## 🚀 Features

- **Real-time Messaging** - Instant message delivery using Socket.io
- **User Authentication** - Secure login/signup with JWT tokens
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern UI** - Clean, intuitive interface built with Tailwind CSS
- **File Sharing** - Support for image and file uploads via Cloudinary
- **User Profiles** - Customizable user profiles with avatars
- **Online Status** - Real-time user presence indicators

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management
- **Axios** - HTTP client
- **React Router** - Client-side routing

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **Cloudinary** - File storage
- **Bcrypt** - Password hashing

## 📸 Screenshots

soon_

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/StreamLine.git
   cd StreamLine
   ```

2. **Install server dependencies**

   ```bash
   cd Server
   npm install
   ```

3. **Install client dependencies**

   ```bash
   cd ../Client
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in the Server directory:

   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   NODE_ENV=development
   ```

5. **Start the development servers**

   Terminal 1 (Backend):

   ```bash
   cd Server
   npm run dev
   ```

   Terminal 2 (Frontend):

   ```bash
   cd Client
   npm run dev
   ```

6. **Open your browser**
   ```
   http://localhost:5173
   ```

## 📝 API Documentation

### Authentication Endpoints

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Message Endpoints

- `GET /api/messages/:userId` - Get messages with specific user
- `POST /api/messages/send/:userId` - Send message to user

### Socket Events

- `user_connected` - User comes online
- `user_disconnected` - User goes offline
- `new_message` - New message received
- `typing` - User is typing
- `stop_typing` - User stopped typing

## 🧪 Testing

soon_

## 🚀 Deployment

soon_
