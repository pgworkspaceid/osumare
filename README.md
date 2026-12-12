# Task Management REST API

A simple RESTful API built with **Node.js and Express.js** to perform CRUD operations on tasks. Data is stored in an in-memory JavaScript array.

## Technologies
- Node.js
- Express.js
- JavaScript
- CORS

## Installation

```bash
npm install
npm run dev
```

Server URL: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Request Body

For creating a task:

```json
{
  "title": "Learn Express",
  "description": "Build a REST API."
}
```

For updating a task (using your current `req.body.data` implementation):

```json
{
  "data": {
    "title": "Updated title",
    "description": "Updated description"
  }
}
```

## Response Status Codes

- `200` – Successful request
- `201` – Task created
- `400` – Invalid request data
- `404` – Task not found

## Notes

- Task IDs are generated automatically.
- New tasks default to `status: false`.
- Data is stored in memory and resets when the server restarts.
- Test endpoints using Hoppscotch or Postman.
