# N5 – REST-style API

## Description

This activity demonstrates a simple REST-style API using Node.js and the built-in HTTP module.

The API manages student records stored in an array. It supports GET, POST, PUT, and DELETE requests.

## How to Run

```bash
cd set2/n5-api
node server.js
```

Server URL: `http://localhost:8001`

## API Endpoints

| Method | Endpoint            | Description                |
|--------|---------------------|----------------------------|
| GET    | `/api/students`     | Get all students           |
| GET    | `/api/students/:id` | Get a student by ID        |
| POST   | `/api/students`     | Add a new student          |
| PUT    | `/api/students/:id` | Update an existing student |
| DELETE | `/api/students/:id` | Delete a student           |

## Sample Student Data

The API starts with three sample student records.

## Testing

All five API endpoints were tested using the terminal with cURL commands.

The API returns JSON responses with appropriate HTTP status codes.