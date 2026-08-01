# Task API with SQLite

A simple RESTful CRUD (Create, Read, Update, Delete) API built using **Node.js**, **Express.js**, and **SQLite**. This project demonstrates how to build a backend API that stores tasks permanently using a SQLite database.

---

## Features

- Create a new task
- Get all tasks
- Get a task by ID
- Update an existing task
- Delete a task
- Input validation
- Persistent data storage using SQLite
- API documentation with Swagger UI

---

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Swagger UI Express
- Nodemon

---

## Why SQLite?

SQLite was chosen because it is lightweight, requires no separate database server, and stores all data in a single database file (`tasks.db`). It is ideal for learning backend development and small applications.

---

## Database

The database file is automatically created when the application starts.

```
tasks.db
```

The application also:

- Creates the `tasks` table automatically if it doesn't exist.
- Inserts three sample tasks only on the first run.
- Preserves all data even after restarting the server.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/heyaqeelpop/Task-api.git
```

Navigate to the project directory:

```bash
cd Task-api
```

Install all dependencies:

```bash
npm install
```

---

## Running the Project

Start the development server using Nodemon:

```bash
npm run dev
```

Nodemon automatically restarts the server whenever you save changes.

The server runs on:

```
http://localhost:5000
```

> **Note:** If your application uses a different port (for example, **3000**), replace `5000` with your port number.

---

## Swagger Documentation

Open your browser and visit:

```
http://localhost:5000/docs
```

Swagger UI provides interactive documentation for all API endpoints.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API Information |
| GET | `/health` | Server Health Check |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a single task |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

---

## Example API Request

### Create a Task

```bash
curl -X POST http://localhost:5000/tasks \
-H "Content-Type: application/json" \
-d "{\"title\":\"Buy Milk\"}"
```

### Example Response

```json
{
    "id": 4,
    "title": "Buy Milk",
    "done": 0
}
```

---

## Example SQL Query

```sql
SELECT * FROM tasks;
```

This query retrieves every task stored in the database.

---

## Project Structure

```
Task-api/
│── tasks.db
│── database.js
│── server.js
│── openapi.json
│── package.json
│── package-lock.json
│── README.md
│── .gitignore
│── node_modules/
```

---

## Database Screenshot

Add a screenshot of your SQLite database viewer here.

Example:

```markdown
![Database Screenshot](images/database.png)
```

---

## Swagger Screenshot

Add a screenshot of Swagger UI here.

Example:

```markdown
![Swagger UI](images/swagger.png)
```

---

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 404 | Not Found |

---

## Notes

- Data is stored permanently in the SQLite database.
- The database is automatically created if it does not exist.
- The `tasks` table is automatically created if missing.
- Three sample tasks are inserted only on the first run.
- The API remains the same even though the storage changed from an in-memory array to SQLite.

---

## Author

**Aqeel Ahmed**

Backend Development Assignment – Week 3 (SQLite CRUD API)