# To-Do List Application

This is a full-stack To-Do List application that allows users to add, view, and delete tasks. The application is structured into two main parts: the backend and the frontend.

## Project Structure

```
todo-list-app
├── backend
│   ├── src
│   │   ├── controllers
│   │   │   └── tasksController.js
│   │   ├── models
│   │   │   └── task.js
│   │   ├── routes
│   │   │   └── tasks.js
│   │   └── app.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── AddTask.js
│   │   │   ├── TaskList.js
│   │   │   └── TaskItem.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend

The backend is built using Node.js and Express. It handles API requests for managing tasks.

### Setup Instructions

1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```

### API Endpoints

- `POST /tasks`: Add a new task.
- `GET /tasks`: Retrieve all tasks.
- `DELETE /tasks/:id`: Delete a task by ID.

## Frontend

The frontend is built using React. It provides a user interface for interacting with the To-Do List.

### Setup Instructions

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the application:
   ```
   npm start
   ```

## Usage

Once both the backend and frontend are running, you can access the application in your web browser. You will be able to add new tasks, view existing tasks, and delete tasks as needed.

## Contributing

Feel free to fork the repository and submit pull requests for any improvements or features you would like to add.