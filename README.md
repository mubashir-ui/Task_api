> **Submission Note:** I am completing this project from Kashmir, where we have recently experienced heavy snowfall of approximately 2–3 feet. Due to severe weather conditions, we have experienced power outages, which have affected my ability to work consistently. With the submission deadline approaching on December 30, these circumstances may have affected my ability to complete and thoroughly verify every part of the project. I have made efforts to implement the required functionality and document the work completed so far. I appreciate your understanding.

# Notes/Task API

**Student:** Mubashir
**Domain:** Backend Development
**Project:** SapphireIQ Notes/Task API

## 1. Overview

Notes/Task API is a RESTful backend application built using Node.js, Express.js, MongoDB, and Mongoose.

The application allows clients to create, retrieve, update, and delete notes/tasks through HTTP endpoints.

It also supports filtering, sorting, and pagination when retrieving notes. Input validation and centralized error handling are implemented to handle invalid requests and application errors.

## 2. Tech Stack

| Technology          | Purpose                                 |
| ------------------- | --------------------------------------- |
| Node.js             | JavaScript runtime                      |
| Express.js 5.3.0    | Backend web framework                   |
| MongoDB             | NoSQL database                          |
| Mongoose 9.13.6     | MongoDB object modeling                 |
| dotenv 18.0.10      | Environment variable management         |
| Supertest           | HTTP endpoint testing                   |
| Node.js Test Runner | Automated test execution                |
| Git and GitHub      | Version control and source code hosting |
| Postman             | API testing and documentation           |

## 3. Features

### Server and Database Setup

- Express server configuration.
- MongoDB connection using Mongoose.
- Environment variable configuration using dotenv.
- Health-check endpoint.

### CRUD Operations

- Create a note.
- Retrieve all notes.
- Retrieve a note by ID.
- Update an existing note.
- Delete a note.

### Validation and Error Handling

- Required field validation.
- Data type validation.
- Empty string validation.
- Maximum field length validation.
- MongoDB ObjectId validation.
- Centralized error-handling middleware.

### Query Features

- Filter notes by title.
- Sort notes by creation or update time.
- Sort in ascending or descending order.
- Paginate results using page and limit parameters.

## 4. Screenshots

API requests and responses were tested using Postman Desktop.

Screenshots are not included in this repository currently, because of that issue which I mentioned first .

## 5. Getting Started

### Prerequisites

Install the following:

- Node.js (v18 or later).
- npm.
- MongoDB Community Server.

### Installation

Clone the repository:

```bash
git clone https://github.com/mubashir-ui/Task_api
```

Navigate into the project directory:

```bash
cd Task_api
```

Install dependencies:

```bash
npm install
```

Create your environment configuration file by copying `.env.example` to `.env`.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables in `.env`.

Start the development server:

```bash
npm run dev
```

The API will run on the configured port.

## 6. Environment Variables

The application uses the following environment variables:

| Variable       | Description                                                  |
| -------------- | ------------------------------------------------------------ |
| PORT           | Port on which the Express server runs                        |
| MONGO_URI      | MongoDB connection string for the application database       |
| MONGO_TEST_URI | MongoDB connection string for the automated testing database |

Example local configuration:

```env
PORT=//////
MONGO_URI=//////////////
MONGO_TEST_URI=mongodb:///////////
```

**Note:** Actual environment credentials are stored in `.env` and are not committed to GitHub. The `.env.example` file contains the required variable names.

## 7. API Reference

Base URL:

```text
http://localhost:5000
```

| Method | Endpoint                  | Description           |
| ------ | ------------------------- | --------------------- |
| GET    | `/api/v1/health`          | Check API health      |
| POST   | `/api/v1/note/create`     | Create a new note     |
| GET    | `/api/v1/note/find`       | Retrieve all notes    |
| GET    | `/api/v1/note/find/:id`   | Retrieve a note by ID |
| PATCH  | `/api/v1/note/update/:id` | Update a note         |
| DELETE | `/api/v1/note/delete/:id` | Delete a note         |

### Create Note

**POST**

```text
/api/v1/note/create
```

Request body:

```json
{
  "title": "Learning Node.js",
  "content": "Understanding Express and MongoDB"
}
```

### Get All Notes

**GET**

```text
/api/v1/note/find
```

Supported query parameters:

| Parameter | Description                | Example                     |
| --------- | -------------------------- | --------------------------- |
| title     | Filter notes by title      | `title=Learning Node.js`    |
| sort      | Field used for sorting     | `sort=createdAt`            |
| order     | Sorting direction          | `order=asc` or `order=desc` |
| page      | Page number                | `page=1`                    |
| limit     | Number of records per page | `limit=10`                  |

Example:

```text
/api/v1/note/find?title=hello=createdAt&order=asc&page=1&limit=10
```

### Get Note by ID

**GET**

```text
/api/v1/note/find/:id
```

### Update Note

**PATCH**

```text
/api/v1/note/update/:id
```

Request body:

```json
{
  "title": "Updated title"
}
or
```json
{
  "content": "Updated content"
}
```

### Delete Note

**DELETE**

```text
/api/v1/note/delete/:id
```

## 8. Tests

Automated tests are implemented using Node.js's built-in test runner, Node Assert, and Supertest.

The tests use a separate MongoDB testing database to avoid modifying application data.

Run the automated tests:

```bash
npm test
```

The tests cover:

- Note creation and database persistence.
- Retrieving all notes.
- Retrieving a note by ID.
- Updating note titles and content.
- Deleting notes.
- Filtering, sorting, and pagination of notes.

## 9. Known Limitations

- Authentication and authorization are not implemented. This was optional according to the project mentor.
- Notes are not associated with individual users. Anyone with API access can interact with the available notes.
- The API has not yet been deployed to a public hosting platform.
- Automated test coverage is focused on the implemented CRUD and query functionality; additional edge-case testing may be required.

## 10. Project Structure

```text
Task_api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │
│   ├── middlewares/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── note.test.js
│
├── postman/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 11. Project Objective

The objective of this project was to develop practical backend development skills by building a RESTful API with Node.js, Express.js, MongoDB, and Mongoose.

The project focuses on REST API design, database operations, request validation, error handling, automated testing, and query-based data retrieval.
