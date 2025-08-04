# Senthuron-Job-Board

## Project Structure

This project consists of two main parts:

### Client
- **Path**: `client/`
- **Description**: The frontend of the application built using React and Vite.
- **Key Features**:
  - TailwindCSS for styling.
  - React Router for navigation.
  - Redux Toolkit for state management.
  - Components organized under `src/components`.
- **Setup**:
  1. Navigate to the `client` directory.
  2. Run `npm install` to install dependencies.
  3. Use `npm run dev` to start the development server.

### Server
- **Path**: `server/`
- **Description**: The backend of the application built using Node.js and Express.
- **Key Features**:
  - MongoDB for database management.
  - Mongoose for schema modeling.
  - Environment variables managed via `.env` file.
  - Routes defined under `server/routes`.
- **Setup**:
  1. Navigate to the `server` directory.
  2. Run `npm install` to install dependencies.
  3. Use `npm run dev` to start the development server.

## How to Run

1. Ensure MongoDB is running locally or provide a connection string in the `.env` file.
2. Start the server and client as described above.
3. Access the application at `http://localhost:8080` (default client port).