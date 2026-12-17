
import React, { Component } from "react";
import ProjectDataService from "../services/project.service";
import { Link } from "react-router-dom";

export default class AddProject extends Component {
  constructor(props) {
    super(props);

    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.saveProject = this.saveProject.bind(this);
    this.newProject = this.newProject.bind(this);

    this.state = {
      title: "",
      description: "",
      submitted: false,
      loading: false,
      error: ""
    };
  }

  onChangeTitle(e) {
    this.setState({ title: e.target.value });
  }

  onChangeDescription(e) {
    this.setState({ description: e.target.value });
  }

  saveProject(e) {
    e.preventDefault();

    const data = {
      title: this.state.title.trim(),
      description: this.state.description.trim()
    };

    if (!data.title) {
      this.setState({ error: "Please enter a project title." });
      return;
    }

    this.setState({ loading: true, error: "" });

    ProjectDataService.create(data)
      .then(() => {
        this.setState({
          submitted: true,
          loading: false,
          error: ""
        });
      })
      .catch(error => {
        this.setState({
          loading: false,
          error:
            error.response?.data?.message ||
            "Could not save the project. Please try again."
        });
      });
  }

  newProject() {
    this.setState({
      title: "",
      description: "",
      submitted: false,
      loading: false,
      error: ""
    });
  }

  render() {
    const { title, description, submitted, loading, error } = this.state;

    return (
      <div className="form-page">
        <div className="form-page-heading">
          <div>
            <p className="dashboard-eyebrow">PROJECT MANAGEMENT</p>
            <h1>Create a New Project</h1>
            <p className="dashboard-subtitle">
              Add a new project to your workspace.
            </p>
          </div>

          <Link to="/projects" className="back-link">
            ← Back to Projects
          </Link>
        </div>

        <div className="submit-form">
          {submitted ? (
            <div className="form-success">
              <div className="success-icon">✓</div>
              <h2>Project created!</h2>
              <p>
                Your new project has been successfully added to your workspace.
              </p>

              <div className="form-success-actions">
                <button
                  className="dashboard-add-button"
                  onClick={this.newProject}
                >
                  + Add Another Project
                </button>

                <Link to="/projects" className="secondary-button">
                  View Projects
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="form-card-heading">
                <h2>Project Details</h2>
                <p>Enter the information for your new project below.</p>
              </div>

              {error && (
                <div className="dashboard-error" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={this.saveProject}>
                <div className="form-group">
                  <label htmlFor="title">
                    Project Title <span className="required-star">*</span>
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    placeholder="e.g. Website Redesign"
                    maxLength="255"
                    value={title}
                    onChange={this.onChangeTitle}
                    required
                  />

                  <small className="field-hint">
                    Give your project a clear and descriptive name.
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description</label>

                  <textarea
                    className="form-control"
                    id="description"
                    placeholder="Describe what this project is about..."
                    maxLength="255"
                    rows="5"
                    value={description}
                    onChange={this.onChangeDescription}
                  />

                  <small className="field-hint">
                    Briefly explain the purpose of this project.
                  </small>
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="dashboard-add-button"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Project →"}
                  </button>

                  <Link to="/projects" className="secondary-button">
                    Cancel
                  </Link>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    );
  }
}
