# Task API

A simple CRUD (Create, Read, Update, Delete) REST API built using **Node.js** and **Express.js**. This project stores tasks in memory (no database) and includes interactive API documentation using **Swagger UI**.

---

## Features

- Create a new task
- Get all tasks
- Get a task by ID
- Update a task
- Delete a task
- Input validation
- Proper HTTP status codes
- Swagger UI documentation

---

## Technologies Used

- Node.js
- Express.js
- Swagger UI Express
- JavaScript

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/task-api.git
```

2. Open the project folder:

```bash
cd task-api
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

---

## Server

Runs on:

```
http://localhost:5000
```

---

## Swagger Documentation

Open your browser and visit:

```
http://localhost:5000/docs
```

You can test all CRUD endpoints directly from Swagger UI.

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/` | API information |
| GET | `/health` | Server health check |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

---

## Example Request

### Create a Task

```bash
curl -i -X POST http://localhost:5000/tasks \
-H "Content-Type: application/json" \
-d "{\"title\":\"Buy milk\"}"
```

### Example Response

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": 4,
  "title": "Buy milk",
  "done": false
}
```

---

## HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Task Created |
| 204 | Task Deleted |
| 400 | Invalid Request |
| 404 | Task Not Found |

---

## Project Structure

```
task-api/
│── node_modules/
│── server.js
│── openapi.json
│── package.json
│── package-lock.json
│── .gitignore
│── README.md
```

---

## Swagger UI Screenshot

Add your Swagger screenshot here.

Example:

```
images/swagger.png
```

Then display it using:

```markdown
![Swagger UI](images/swagger.png)
```

---

## Notes

- This project uses **in-memory storage**, so tasks are lost whenever the server restarts.
- No database is used, as required by the assignment.

---

## Author

**Aqeel Ahmed**

Built as part of the Week 2 Backend CRUD API Assignment.