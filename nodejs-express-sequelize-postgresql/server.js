require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

const db = require("./app/models");

// Allow requests from the React development server.
const allowedOrigins = [
  "http://localhost:3000",
  "https://full-stack-project-management-app.vercel.app"
];

app.use(cors({
  origin: allowedOrigins
}));

// parse requests of content-type - application/json
app.use(bodyParser.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bodan application." });
});

require("./app/routes/project.routes")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8080;
db.sequelize.sync()
  .then(() => {
    console.log("Database is ready.");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}.`);
    });
  })
  .catch(err => {
    console.error("Unable to connect to or sync the database:", err);
  });