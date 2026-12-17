# Full-Stack Project Management App

A modern, responsive full-stack project management application built with **React.js, Node.js, Express.js, and PostgreSQL**.

The application allows users to create, view, search, update, publish, and delete projects through a clean and intuitive dashboard.

**[Live Demo](https://full-stack-project-management-app.vercel.app)** · **[GitHub Repository](https://github.com/bodanbojkovski/full-stack-project-management-app)**

---

## Screenshots

### Dashboard
![Project Dashboard](screenshots/project-list.png)

### Create a Project
![Add Project](screenshots/add-project.png)

### Edit a Project
![Edit Project](screenshots/edit-project.png)

---

## Features

- Modern and responsive dashboard
- View all projects in an organized table
- Create new projects
- Edit existing projects
- Delete individual projects
- Delete all projects
- Search projects by title
- Publish and unpublish projects
- Project status indicators (Published / Pending)
- RESTful API for project management
- PostgreSQL database integration

## Technologies Used

### Frontend
- React.js
- React Router
- Bootstrap
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- CORS
- dotenv

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – PostgreSQL database hosting

---

## Project Structure

```text
full-stack-project-management-app/
│
├── nodejs-express-sequelize-postgresql/
│   ├── app/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── package.json
│   └── server.js
│
├── react-crud/
│   ├── public/
│   ├── src/
│   │   ├── common/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── screenshots/
│
└── README.md
```

---

## Getting Started

Follow these instructions to run the application locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/bodanbojkovski/full-stack-project-management-app.git
```

Navigate into the project:

```bash
cd full-stack-project-management-app
```

### 2. Set Up the Database

Create a PostgreSQL database named:

```sql
CREATE DATABASE testdb;
```

### 3. Configure the Backend

Navigate to the backend folder:

```bash
cd nodejs-express-sequelize-postgresql
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend folder:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=testdb
DB_DIALECT=postgres
```

Replace the example database credentials with your own PostgreSQL configuration.

Start the backend server:

```bash
node server.js
```

The backend runs on the port configured in `server.js` (8080 by default).

### 4. Configure the Frontend

Open a second terminal window and navigate to the frontend folder:

```bash
cd full-stack-project-management-app/react-crud
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `react-crud` folder and configure the backend API URL:

```env
REACT_APP_API_URL=http://localhost:8080/api
```

Make sure the port matches the backend port configured in `server.js`.

Start the React development server:

```bash
npm start
```

The frontend runs on:

```text
http://localhost:3000
```

If you change the frontend `.env` file, restart the React development server.

---

## Running the Application

Make sure both servers are running.

| Application | URL |
|---|---|
| React Frontend | http://localhost:3000 |
| Express Backend | http://localhost:8080 |
| PostgreSQL | localhost |

Open `http://localhost:3000` in your browser to use the application.

---

## Environment Variables

The application uses environment variables to configure the backend database connection and frontend API URL.

**Never commit `.env` files or expose database passwords and other sensitive credentials publicly.**

---

## Future Improvements

- User authentication and authorization
- User-specific project management
- Project deadlines and task tracking
- Improved project filtering and sorting

---

## Author

**Bodan Bojkovski**

[GitHub Profile](https://github.com/bodanbojkovski)

---

Built as a full-stack development project to practice React, REST APIs, Node.js, Express, Sequelize, and PostgreSQL.
