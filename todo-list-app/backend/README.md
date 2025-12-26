# Backend To-Do List Application

This is the backend part of the To-Do List application built using Node.js, Express, and MongoDB.

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd todo-list-app/backend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up the environment variables:**
   Create a `.env` file in the root of the backend directory and add the following:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   PORT=5000
   ```

4. **Run the application:**
   ```
   npm start
   ```

## API Endpoints

### Tasks

- **GET /tasks**
  - Description: Retrieve all tasks.
  - Response: List of tasks.

- **POST /tasks**
  - Description: Add a new task.
  - Request Body: `{ "title": "Task Title", "description": "Task Description", "completed": false }`
  - Response: The created task.

- **DELETE /tasks/:id**
  - Description: Delete a task by ID.
  - Response: Confirmation of deletion.

## Folder Structure

- **src/**
  - **controllers/**: Contains the logic for handling requests related to tasks.
  - **models/**: Contains the Mongoose model for tasks.
  - **routes/**: Contains the route definitions for task-related operations.
  - **app.js**: Entry point for the backend application.

## Technologies Used

- Node.js
- Express
- Mongoose
- MongoDB

## License

This project is licensed under the MIT License.