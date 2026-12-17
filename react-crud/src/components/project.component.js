
import React, { Component } from "react";
import ProjectDataService from "../services/project.service";
import { withRouter } from "../common/with-router";
import { Link } from "react-router-dom";

class Project extends Component {
  constructor(props) {
    super(props);

    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.getProject = this.getProject.bind(this);
    this.updatePublished = this.updatePublished.bind(this);
    this.updateProject = this.updateProject.bind(this);
    this.deleteProject = this.deleteProject.bind(this);

    this.state = {
      currentProject: {
        id: null,
        title: "",
        description: "",
        published: false
      },
      loading: true,
      saving: false,
      message: "",
      error: ""
    };
  }

  componentDidMount() {
    this.getProject(this.props.router.params.id);
  }

  onChangeTitle(e) {
    this.setState(prevState => ({
      currentProject: {
        ...prevState.currentProject,
        title: e.target.value
      }
    }));
  }

  onChangeDescription(e) {
    this.setState(prevState => ({
      currentProject: {
        ...prevState.currentProject,
        description: e.target.value
      }
    }));
  }

  getProject(id) {
    ProjectDataService.get(id)
      .then(response => {
        this.setState({
          currentProject: response.data,
          loading: false
        });
      })
      .catch(() => {
        this.setState({
          loading: false,
          error: "Unable to load this project."
        });
      });
  }

  updatePublished(status) {
    const data = {
      ...this.state.currentProject,
      published: status
    };

    this.setState({ saving: true, error: "", message: "" });

    ProjectDataService.update(data.id, data)
      .then(() => {
        this.setState(prevState => ({
          currentProject: {
            ...prevState.currentProject,
            published: status
          },
          saving: false,
          message: status
            ? "Project published successfully!"
            : "Project moved to pending successfully."
        }));
      })
      .catch(() => {
        this.setState({
          saving: false,
          error: "Unable to update project status."
        });
      });
  }

  updateProject() {
    const { currentProject } = this.state;

    if (!currentProject.title.trim()) {
      this.setState({ error: "Project title cannot be empty." });
      return;
    }

    this.setState({ saving: true, error: "", message: "" });

    ProjectDataService.update(currentProject.id, currentProject)
      .then(() => {
        this.setState({
          saving: false,
          message: "Project updated successfully!"
        });
      })
      .catch(() => {
        this.setState({
          saving: false,
          error: "Unable to update project. Please try again."
        });
      });
  }

  deleteProject() {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    ProjectDataService.delete(this.state.currentProject.id)
      .then(() => {
        this.props.router.navigate("/projects");
      })
      .catch(() => {
        this.setState({
          error: "Unable to delete project. Please try again."
        });
      });
  }

  render() {
    const {
      currentProject,
      loading,
      saving,
      message,
      error
    } = this.state;

    if (loading) {
      return <div className="dashboard-empty">Loading project...</div>;
    }

    if (error && !currentProject.id) {
      return (
        <div className="dashboard-empty">
          <h3>{error}</h3>
          <Link to="/projects" className="dashboard-add-button">
            Back to Projects
          </Link>
        </div>
      );
    }

    return (
      <div className="form-page">
        <div className="form-page-heading">
          <div>
            <p className="dashboard-eyebrow">PROJECT MANAGEMENT</p>
            <h1>Edit Project</h1>
            <p className="dashboard-subtitle">
              Update your project information and status.
            </p>
          </div>

          <Link to="/projects" className="back-link">
            ← Back to Projects
          </Link>
        </div>

        <div className="edit-form">
          <div className="form-card-heading">
            <h2>Project Details</h2>
            <p>Make changes to your project below.</p>
          </div>

          {error && (
            <div className="dashboard-error" role="alert">
              {error}
            </div>
          )}

          {message && (
            <div className="form-message-success" role="status">
              ✓ {message}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="title">Project Title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              maxLength="255"
              value={currentProject.title}
              onChange={this.onChangeTitle}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              className="form-control"
              id="description"
              rows="5"
              maxLength="255"
              value={currentProject.description || ""}
              onChange={this.onChangeDescription}
            />
          </div>

          <div className="project-status-section">
            <div>
              <label>Current Status</label>
              <p>Change whether this project is published.</p>
            </div>

            <span
              className={
                currentProject.published
                  ? "dashboard-status published"
                  : "dashboard-status pending"
              }
            >
              {currentProject.published ? "Published" : "Pending"}
            </span>
          </div>

          <div className="form-actions">
            <button
              className="dashboard-add-button"
              onClick={this.updateProject}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            {currentProject.published ? (
              <button
                className="secondary-button"
                onClick={() => this.updatePublished(false)}
                disabled={saving}
              >
                Unpublish
              </button>
            ) : (
              <button
                className="secondary-button"
                onClick={() => this.updatePublished(true)}
                disabled={saving}
              >
                Publish
              </button>
            )}
          </div>

          <div className="danger-zone">
            <div>
              <h3>Delete Project</h3>
              <p>
                Permanently remove this project from your workspace.
              </p>
            </div>

            <button
              className="danger-button"
              onClick={this.deleteProject}
              disabled={saving}
            >
              Delete Project
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(Project);
