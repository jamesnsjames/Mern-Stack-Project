# MERN Places App

A full-stack app where users sign up and share places, each with a photo, description and address. Built with MongoDB, Express, React and Node.js as a learning project.

## Features

- Sign up and log in, with a profile picture
- Password hashing (bcrypt) and JWT authentication
- Automatic logout when the one-hour token expires, and session restore on refresh
- Add, edit and delete places; only the creator can change them
- Image uploads (JPEG and PNG)
- View a place on a map (OpenLayers and OpenStreetMap)
- Lazy-loaded pages

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 16, React Router 5, Context API, custom hooks |
| Backend | Node.js, Express 5, Multer, express-validator |
| Database | MongoDB Atlas with Mongoose |

## Project structure

```
frontend/   React app
backend/    REST API
```

## Getting started

You need a recent version of Node.js (20.19 or newer) and a MongoDB Atlas cluster.

### 1. Clone

```bash
git clone https://github.com/jamesnsjames/Mern-Stack-Project.git
cd Mern-Stack-Project
```

### 2. Backend

```bash
cd backend
npm install
cp nodemon.example.json nodemon.json
```

Fill in `nodemon.json` with your own values:

| Variable | Meaning |
|---|---|
| `DB_USER` | Atlas database username |
| `DB_PASSWORD` | Atlas database password |
| `DB_NAME` | Database name |
| `JWT_KEY` | Long random string used to sign tokens |

In `app.js`, replace the cluster address in the connection string with your own cluster's address. Add your IP address to the Atlas access list, then run:

```bash
npm start
```

The API runs on `http://localhost:5000`.

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

The app opens on `http://localhost:3000`.

## API

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users` | No | List users |
| POST | `/api/users/signup` | No | Create an account (multipart form with `image`) |
| POST | `/api/users/login` | No | Log in |
| GET | `/api/places/:pid` | No | Get one place |
| GET | `/api/places/user/:uid` | No | Get a user's places |
| POST | `/api/places` | Yes | Add a place (multipart form with `image`) |
| PATCH | `/api/places/:pid` | Yes | Update title and description |
| DELETE | `/api/places/:pid` | Yes | Delete a place |

Protected routes need the header `Authorization: Bearer <token>`.

## Known limitations

- Addresses are not geocoded yet: every new place gets the same fixed map coordinates.
- Uploaded images are stored on the server's disk.
- Not yet configured for production deployment (the port and API origin settings are for local development).
