# Blog Platform API

A full-featured blog platform built with **TypeScript**, **Node.js**, and **Express**. This project provides a robust API for managing user profiles, real-time notifications (via Server-Sent Events), and mock chart data generation.

## Features

- **User Profile Management** — Create, read, and update user profiles with MongoDB (Mongoose)
- **Real-Time Notifications** — Server-Sent Events (SSE) endpoint for live push notifications with toast-style UI
- **Chart Data Generator** — Mock data generation for bar, line, and pie chart types
- **Static Frontend** — A demo UI for sending and receiving toast notifications in real-time
- **TypeScript** — Full type safety across the entire codebase
- **Validation** — Input validation on profile fields (email format, bio length, display name requirements)

## Tech Stack

| Layer          | Technology                              |
| -------------- | --------------------------------------- |
| Runtime        | Node.js                                 |
| Language       | TypeScript                              |
| Framework      | Express                                 |
| Database       | MongoDB (via Mongoose)                  |
| Real-Time      | Server-Sent Events (SSE)                |
| Frontend       | Vanilla HTML, CSS, JavaScript           |

## Project Structure

```
├── public/                      # Static frontend files
│   ├── index.html               # Toast notification demo UI
│   ├── script.js                # (reserved for future frontend logic)
│   └── styles.css               # (reserved for future styles)
├── src/
│   ├── app.ts                   # Express application entry point
│   ├── routes/
│   │   ├── notificationRoutes.ts # SSE + CRUD for notifications
│   │   ├── profileRoutes.ts     # User profile CRUD
│   │   └── chartRoutes.ts       # Chart type listing + data generation
│   ├── services/
│   │   ├── notificationService.ts # SSE client management & broadcasting
│   │   ├── profileService.ts   # Profile business logic & validation
│   │   └── chartService.ts     # Mock chart data generation
│   ├── models/
│   │   └── UserProfile.ts      # Mongoose schema & model
│   ├── store/
│   │   └── notificationStore.ts # In-memory notification store
│   └── types/
│       ├── index.ts             # Re-exports
│       ├── notification.ts      # Notification type definitions
│       ├── profile.ts           # User profile type definitions
│       └── chart.ts             # Chart type definitions
├── package.json
├── tsconfig.json
├── .env.example                 # Environment variable template
├── .gitignore
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- [npm](https://www.npmjs.com/) v9 or later
- [MongoDB](https://www.mongodb.com/) (local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

At minimum, you need to set `MONGODB_URI` to point to your MongoDB instance.

### 4. Start the server

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

Open the URL in your browser to access the notification demo UI.

## API Reference

### Notifications

#### `GET /api/subscribe`

Subscribe to the Server-Sent Events stream for real-time notifications.

**Response:** SSE stream with `data` events containing JSON notification objects.

#### `POST /api/notifications`

Create and broadcast a new notification.

**Request Body:**

```json
{
  "type": "info | success | warning | error",
  "message": "Your notification message"
}
```

**Response:** `201 Created` with the created notification object.

#### `GET /api/notifications`

Retrieve all notifications.

**Response:** `200 OK` with an array of notification objects.

#### `PATCH /api/notifications/:id/read`

Mark a notification as read.

**Response:** `200 OK` on success, `404 Not Found` if the notification ID does not exist.

#### `DELETE /api/notifications`

Clear all notifications.

**Response:** `204 No Content`.

### User Profiles

#### `GET /api/profile/:userId`

Retrieve a user profile by user ID.

**Response:** `200 OK` with the profile object, or `404 Not Found`.

#### `POST /api/profile`

Create a new user profile.

**Request Body:**

```json
{
  "userId": "string (required)",
  "displayName": "string (required)",
  "email": "string (required)",
  "bio": "string (optional, max 500 chars)",
  "avatarUrl": "string (optional)"
}
```

**Response:** `201 Created` with the created profile, or `400 Bad Request` on validation error.

#### `PUT /api/profile/:userId`

Update an existing user profile.

**Request Body:** Any subset of updatable fields:

```json
{
  "displayName": "string",
  "email": "string",
  "bio": "string",
  "avatarUrl": "string"
}
```

**Response:** `200 OK` with the updated profile, `404 Not Found`, or `400 Bad Request` on validation error.

### Charts

#### `GET /api/charts/types`

Retrieve the list of supported chart types.

**Response:** `200 OK` with an array of chart type strings: `["bar", "line", "pie"]`.

#### `POST /api/charts/data`

Generate mock chart data based on the provided configuration.

**Request Body:**

```json
{
  "config": {
    "title": "Chart Title (required)",
    "type": "bar | line | pie (required)",
    "width": 800,
    "height": 600
  }
}
```

**Response:** `200 OK` with generated chart data, or `400 Bad Request` on invalid config.

## Running Tests

```bash
npm test
```

## Environment Variables

| Variable      | Description                  | Default               |
| ------------- | ---------------------------- | --------------------- |
| `PORT`        | Server port number           | `3000`                |
| `MONGODB_URI` | MongoDB connection string    | `mongodb://localhost:27017/blog-platform` |

See [`.env.example`](./.env.example) for a full template.

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.