# Real-Time Chat App

A MERN chat application with JWT authentication, real-time messaging with Socket.IO, online user status, and a React frontend.

## Requirements

- Git
- Node.js (LTS) and npm
- A MongoDB database, such as MongoDB Atlas or a local MongoDB server

## Clone the repository

Replace `<repository-url>` with the HTTPS or SSH URL of this repository:

```powershell
git clone <repository-url>
cd mern-chat-app
```

## Configure environment variables

Create a `.env` file in the project root, alongside `package.json`:

```env
PORT=8000
MONGO_DB_URI=mongodb+srv://<db-username>:<db-password>@<cluster-host>/<database-name>?retryWrites=true&w=majority
JWT_SECRET=<a-long-random-secret>
NODE_ENV=development
```

Replace the placeholders with your MongoDB database credentials, Atlas cluster hostname (or local MongoDB URI), database name, and a long random JWT secret. If your password contains special characters, URL-encode them in the connection URI. In MongoDB Atlas, also allow connections from your current IP address.

Keep `.env` private. It is excluded by `.gitignore`; do not commit it or share its contents. For a deployed service, configure the same variables in that hosting provider's environment settings.

## Install dependencies

Run these commands from the project root:

```powershell
npm install
npm install --prefix frontend
```

## Run locally in development

Start the backend from the project root:

```powershell
npm run server
```

In a second terminal, also from the project root, start the Vite development server:

```powershell
npm run dev --prefix frontend
```

Open <http://localhost:3000>. Vite forwards `/api` requests to the backend on port `8000`. Confirm the backend terminal logs `Connected to MongoDB`; if it logs a connection error, check `MONGO_DB_URI`, the Atlas network access list, and database credentials.

## Build and run the production app locally

Build the frontend and start the Express server:

```powershell
npm run build
npm start
```

Open <http://localhost:8000>. Express serves the built frontend from `frontend/dist` and the API from the same origin.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run server` | Run the backend with Nodemon |
| `npm run dev --prefix frontend` | Run the frontend development server |
| `npm run build` | Install dependencies and build the frontend |
| `npm start` | Run the backend, serving the production frontend build |
