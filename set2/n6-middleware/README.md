
# N6 - Middleware

## Description
This activity extends the N5 Student REST API by adding custom middleware using Node.js.

## Middleware Used

1. **Logger Middleware** - Displays the HTTP method, requested URL, and date and time of every incoming request in the terminal.

2. **JSON Middleware** - Sets the Content-Type header to application/json for API responses.

Both middleware functions call next() to continue the request-response process.

## How to Run

```bash
node server.js
```

Server URL:
http://localhost:8002

## API Endpoints

| Method | Endpoint          | Description |
|--------|-------------------|---------------------|
| GET    | /api/students     | Get all students    |
| GET    | /api/students/:id | Get a student by ID |
| POST   | /api/students     | Add a student       |
| PUT    | /api/students/:id | Update a student    |
| DELETE | /api/students/:id | Delete a student    |

## Screenshots

The screenshots folder contains the API endpoint test results and middleware logger output.

## Explanation

See N6_answers.docx for the explanation of middleware and its role in the request-response cycle.

## Middleware Request Flow

1. A client sends an HTTP request.
2. The logger middleware records the method, URL, and date/time.
3. The JSON middleware sets the response Content-Type header.
4. The next() function passes control to the next middleware.
5. The route handler processes the request and sends the JSON response.