# To-Do List Application - Frontend

## Overview
This is the frontend part of the To-Do List application built using React. It allows users to add, view, and delete tasks.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the frontend directory:
   ```
   cd todo-list-app/frontend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
This will open the application in your default web browser at `http://localhost:3000`.

## Folder Structure
- **src/**: Contains the source code for the frontend application.
  - **components/**: Contains React components for adding and displaying tasks.
    - **AddTask.js**: Component for adding new tasks.
    - **TaskList.js**: Component for displaying the list of tasks.
    - **TaskItem.js**: Component for displaying individual task details.
  - **App.js**: Main application component that manages state and renders components.
  - **index.js**: Entry point of the application.

## Usage
- Users can add tasks using the form provided in the AddTask component.
- The TaskList component fetches and displays all tasks from the backend.
- Each task can be deleted using the delete button in the TaskItem component.

## API Integration
The frontend communicates with the backend API to perform CRUD operations on tasks. Ensure the backend server is running to interact with the frontend.

## License
This project is licensed under the MIT License.