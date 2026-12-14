# Full-Stack Project Management App

A full-stack project management application built with **React.js**, **Node.js**, **Express.js**, and **PostgreSQL**. The application allows users to create, view, update, and delete projects through a simple and responsive interface.

## Features

- View a list of projects
- Create new projects
- Edit existing projects
- Delete projects
- REST API for project management
- PostgreSQL database integration
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- React Router
- Bootstrap
- Axios

### Backend
- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- CORS
- dotenv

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
│   ├── .env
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
└── README.md
```

## Getting Started

Follow these instructions to run the application locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/bodanbojkovski/full-stack-project-management-app.git
```

Navigate into the project:

```bash
cd full-stack-project-management-app
```

### 2. Set up the database

Create a PostgreSQL database named:

```sql
CREATE DATABASE testdb;
```

### 3. Configure the backend

Navigate to the backend folder:

```bash
cd nodejs-express-sequelize-postgresql
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend folder and add your database configuration:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=testdb
DB_DIALECT=postgres
```

Replace `your_postgresql_password` with your own PostgreSQL password.

Start the backend server:

```bash
node server.js
```

The backend runs on:

`http://localhost:8080`

### 4. Set up the frontend

Open a second terminal window and navigate to the frontend folder:

```bash
cd full-stack-project-management-app/react-crud
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend runs on:

`http://localhost:3000`

## Running the Application

Make sure both servers are running:

| Application | URL |
|---|---|
| React Frontend | http://localhost:3000 |
| Express Backend | http://localhost:8080 |
| PostgreSQL | localhost |

Open `http://localhost:3000` in your browser to use the application.

## Environment Variables

The backend uses environment variables to keep database credentials out of the source code.

**Never commit your `.env` file or expose database passwords and other secrets publicly.**

## Future Improvements

- User authentication and authorization
- Search and filtering
- Project categories and status management
- Deployment to a cloud hosting platform

## Author

**Bodan Bojkovski**

[GitHub Profile](https://github.com/bodanbojkovski)

---

Built as a full-stack development project to practice React, REST APIs, Node.js, Express, Sequelize, and PostgreSQL.


## Screenshots

### Projects List
![Projects List](screenshots/projects-list.png)

### Add Project
![Add Project](screenshots/add-project.png)

### Edit Project
![Edit Project](screenshots/edit-project.png)
