# Todo List Application


This repository contains a responsive and feature-rich Todo list application built with React, TypeScript, and Vite. The application fetches data from the JSONPlaceholder API and provides a user-friendly interface to view, search, and filter tasks.
### Note: 
Simple implementation and no any fancy desgin, just focus on functionality, also I used only react libarary only, so all features here I wrote it, beacuase the case of the project not needs to install libraries.

## Features

-   **Fetch and Display Todos**: Asynchronously fetches and displays a list of tasks from a remote API.
-   **Search Functionality**: A real-time search input allows filtering tasks by their ID or title.
-   **Debounced Input**: Implements a `useDebounce` hook to optimize search performance by delaying API calls or filtering logic until the user has stopped typing.
-   **Status Filtering**: Users can filter tasks based on their completion status: "All", "Completed", or "Pending".
-   **Robust State Management**: Gracefully handles loading, success, and error states during data fetching.
-   **Offline Detection**: Utilizes a `useOnlineStatus` hook to detect the user's network status and provide appropriate feedback.
-   **Retry on Failure**: A "Retry" button is displayed on network or server errors, allowing the user to attempt the data fetch again.
-   **Component-Based Architecture**: The UI is built with modular and reusable React components for maintainability and scalability.

## Tech Stack

-   **Frontend**: React, TypeScript
-   **Build Tool**: Vite
-   **Styling**: CSS with a focus on modern, clean design
-   **Linting**: ESLint

## Project Structure

The source code is organized into logical directories to maintain clarity and separation of concerns.

```
/src
├── components/   # Reusable React components (TodoCard, CustomInput, etc.)
├── hooks/        # Custom hooks for shared logic (useFetch, useDebounce, etc.)
├── utils/        # Utility functions (e.g., error handling)
├── constant.ts   # Application constants, like API endpoints
├── types.tsx     # TypeScript type definitions
├── App.tsx       # Main application component
└── main.tsx      # Entry point of the application
```

## Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ahmedammarsd/next_level_assignment.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd next_level_assignment
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Available Scripts

-   `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
-   `npm run build`: Compiles the TypeScript code and bundles the application for production.
-   `npm run lint`: Lints the source code using ESLint to check for code quality and style issues.
-   `npm run preview`: Starts a local server to preview the production build.
