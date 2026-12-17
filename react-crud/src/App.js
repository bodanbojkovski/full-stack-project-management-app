
import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import React, { Component } from "react";
import { Routes, Route, NavLink } from "react-router-dom";


import AddProject from "./components/add-project.component";
import Project from "./components/project.component";
import ProjectList from "./components/projects-list.component";

class App extends Component {
  render() {
    return (
      <div>
        <nav className="app-navbar">
          <NavLink to="/projects" className="navbar-brand-custom">
            <span className="brand-icon">P</span>
            <span>ProjectFlow</span>
          </NavLink>

          <div className="navbar-links">
            <NavLink
              to="/projects"
              end
              className={({ isActive }) =>
                isActive ? "navbar-link active" : "navbar-link"
              }
            >
              Dashboard
            </NavLink>
          </div>

          <NavLink
            to="/add"
            className={({ isActive }) =>
              isActive
                ? "navbar-add-button active"
                : "navbar-add-button"
            }
          >
            <span>+</span> New Project
          </NavLink>
        </nav>


        <Routes>
          <Route path="/" element={<ProjectList />} />
          <Route path="/projects" element={<ProjectList />} />
          <Route path="/add" element={<AddProject />} />
          <Route path="/projects/:id" element={<Project />} />
        </Routes>
      </div>
    );
  }
}

export default App;
