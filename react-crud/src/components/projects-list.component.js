
import React, { Component } from "react";
import ProjectDataService from "../services/project.service";
import { Link } from "react-router-dom";

export default class ProjectsList extends Component {
  constructor(props) {
    super(props);

    this.onChangeSearchTitle = this.onChangeSearchTitle.bind(this);
    this.retrieveProjects = this.retrieveProjects.bind(this);
    this.refreshList = this.refreshList.bind(this);
    this.setActiveProject = this.setActiveProject.bind(this);
    this.removeAllProjects = this.removeAllProjects.bind(this);
    this.searchTitle = this.searchTitle.bind(this);

    this.state = {
      projects: [],
      currentProject: null,
      currentIndex: -1,
      searchTitle: "",
      loading: true,
      error: ""
    };
  }

  componentDidMount() {
    this.retrieveProjects();
  }

  onChangeSearchTitle(e) {
    this.setState({ searchTitle: e.target.value });
  }

  retrieveProjects() {
    this.setState({ loading: true, error: "" });

    ProjectDataService.getAll()
      .then(response => {
        this.setState({
          projects: response.data,
          loading: false
        });
      })
      .catch(() => {
        this.setState({
          loading: false,
          error: "Unable to load projects. Please try again."
        });
      });
  }

  refreshList() {
    this.retrieveProjects();
    this.setState({
      currentProject: null,
      currentIndex: -1
    });
  }

  setActiveProject(project, index) {
    this.setState({
      currentProject: project,
      currentIndex: index
    });
  }

  removeAllProjects() {
    if (!window.confirm("Are you sure you want to delete all projects?")) {
      return;
    }

    ProjectDataService.deleteAll()
      .then(() => {
        this.refreshList();
      })
      .catch(() => {
        this.setState({ error: "Unable to delete projects." });
      });
  }

  searchTitle() {
    if (!this.state.searchTitle.trim()) {
      this.retrieveProjects();
      return;
    }

    this.setState({ loading: true, error: "" });

    ProjectDataService.findByTitle(this.state.searchTitle)
      .then(response => {
        this.setState({
          projects: response.data,
          currentProject: null,
          currentIndex: -1,
          loading: false
        });
      })
      .catch(() => {
        this.setState({
          loading: false,
          error: "Search failed. Please try again."
        });
      });
  }

  render() {
    const {
      searchTitle,
      projects,
      currentProject,
      currentIndex,
      loading,
      error
    } = this.state;

    const publishedCount = projects.filter(
      project => project.published
    ).length;

    const pendingCount = projects.length - publishedCount;

    return (
      <div className="dashboard">

        {/* Page heading */}
        <div className="dashboard-heading">
          <div>
            <p className="dashboard-eyebrow">OVERVIEW</p>
            <h1>Project Dashboard</h1>
            <p className="dashboard-subtitle">
              Manage and keep track of all your projects.
            </p>
          </div>

          <Link to="/add" className="dashboard-add-button">
            <span>+</span> Add Project
          </Link>
        </div>

        {/* Statistics */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-icon">▦</div>
            <div>
              <p>Total Projects</p>
              <h2>{projects.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon published-icon">✓</div>
            <div>
              <p>Published</p>
              <h2>{publishedCount}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending-icon">◷</div>
            <div>
              <p>Pending</p>
              <h2>{pendingCount}</h2>
            </div>
          </div>
        </div>

        {/* Projects section */}
        <div className="projects-panel">
          <div className="projects-panel-header">
            <div>
              <h2>All Projects</h2>
              <p>View and manage your projects.</p>
            </div>

            <div className="project-search">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTitle}
                onChange={this.onChangeSearchTitle}
                onKeyDown={e => {
                  if (e.key === "Enter") this.searchTitle();
                }}
              />
              <button onClick={this.searchTitle}>
                Search
              </button>
            </div>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          {loading ? (
            <div className="dashboard-empty">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="dashboard-empty">
              <h3>No projects found</h3>
              <p>Try another search or create your first project.</p>
              <Link to="/add" className="dashboard-add-button">
                + Add Project
              </Link>
            </div>
          ) : (
            <div className="projects-table-wrapper">
              <table className="projects-table">
                <thead>
                  <tr>
                    <th>PROJECT NAME</th>
                    <th>DESCRIPTION</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {projects.map((project, index) => (
                    <tr
                      key={project.id}
                      className={
                        index === currentIndex ? "selected-row" : ""
                      }
                      onClick={() => this.setActiveProject(project, index)}
                    >
                      <td className="project-name">
                        {project.title}
                      </td>

                      <td className="project-description">
                        {project.description || "No description"}
                      </td>

                      <td>
                        <span
                          className={
                            project.published
                              ? "dashboard-status published"
                              : "dashboard-status pending"
                          }
                        >
                          {project.published ? "Published" : "Pending"}
                        </span>
                      </td>

                      <td>
                        <Link
                          to={"/projects/" + project.id}
                          className="dashboard-edit-link"
                          onClick={e => e.stopPropagation()}
                        >
                          Edit →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Selected project details */}
          {currentProject && (
            <div className="selected-project">
              <div>
                <p className="dashboard-eyebrow">SELECTED PROJECT</p>
                <h3>{currentProject.title}</h3>
                <p>
                  {currentProject.description || "No description provided."}
                </p>
              </div>

              <Link
                to={"/projects/" + currentProject.id}
                className="dashboard-add-button"
              >
                Edit Project →
              </Link>
            </div>
          )}

          {projects.length > 0 && (
            <div className="projects-panel-footer">
              <span>{projects.length} project(s)</span>
              <button
                className="delete-all-button"
                onClick={this.removeAllProjects}
              >
                Remove All Projects
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
}
