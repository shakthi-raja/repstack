# RepStack

A full-stack workout tracking application designed for performance and usability. Built with the MERN stack (MongoDB, Express, React, Node.js).

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)

## Overview

RepStack is a robust application that allows users to log, track, and manage their daily workout routines. It features a responsive dashboard, secure user authentication, and a modern user interface with light and dark mode support.

## Key Features

- **Authentication:** Secure user registration and login using JSON Web Tokens (JWT).
- **Workout Management:** Create, read, update, and delete (CRUD) workout entries.
- **Detailed Tracking:** input fields for Exercise Title, Load (kg), Sets, and Reps.
- **Responsive Design:** Optimized layout for desktop, tablet, and mobile devices.
- **Theming:** Integrated Light and Dark modes with persistent user preference.

## Technology Stack

- **Frontend:** React 18, Vite, CSS3 (Custom Properties & Animations).
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB, Mongoose ODM.
- **Security:** Bcrypt for password hashing, JWT for session management.

## Installation

### Prerequisites

Ensure you have Node.js and npm installed on your machine. You will also need a MongoDB connection string (URI).

### 1. Clone the Repository

```bash
git clone https://github.com/shakthi-raja/repstack.git
cd repstack
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following configuration:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
SECRET=your_jwt_secret_string
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal window, navigate to the frontend directory, and install dependencies:

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

## Usage

1.  Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).
2.  Register for a new account or log in with existing credentials.
3.  Use the dashboard to add new workouts and view your history.
4.  Toggle the theme icon in the navigation bar to switch between light and dark modes.

## License

This repository is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
