import React, { Component } from "react";
import ProjectDataService from "../services/project.service";

export default class AddProject extends Component {
  constructor(props) {
    super(props);
    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.saveProject = this.saveProject.bind(this);
    this.newProject = this.newProject.bind(this);

    this.state = {
      id: null,
      title: "",
      description: "", 
      published: false,

      submitted: false,
      error: ""
    };
  }

  onChangeTitle(e) {
    this.setState({
      title: e.target.value
    });
  }

  onChangeDescription(e) {
    this.setState({
      description: e.target.value
    });
  }

  saveProject() {
    var data = {
      title: this.state.title,
      description: this.state.description
    };

    if (!data.title.trim()) {
      this.setState({ error: "Please enter a project title." });
      return;
    }

    ProjectDataService.create(data)
      .then(response => {
        this.setState({
          id: response.data.id,
          title: response.data.title,
          description: response.data.description,
          published: response.data.published,

          submitted: true,
          error: ""
        });
        console.log(response.data);
      })
      .catch(e => {
        console.error("Could not create project:", e);
        this.setState({
          error: e.response?.data?.message || "Could not save the project. Check that the backend is running."
        });
      });
  }

  newProject() {
    this.setState({
      id: null,
      title: "",
      description: "",
      published: false,

      submitted: false,
      error: ""
    });
  }

    render() {
        return (
            <div className="submit-form">
                {this.state.submitted ? (
                <div>
                    <div className="alert alert-success" role="alert">
                      Your project was added successfully!
                    </div>
                    <button className="btn btn-success" onClick={this.newProject}>
                    Add
                    </button>
                </div>
                ) : (
                <div>
                    <h4>Add a Project</h4>
                    {this.state.error && (
                      <div className="alert alert-danger" role="alert">{this.state.error}</div>
                    )}
                    <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        className="form-control"
                        id="title"
                        required
                        maxLength="255"
                        value={this.state.title}
                        onChange={this.onChangeTitle}
                        name="title"
                    />
                    </div>

                    <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <input
                        type="text"
                        className="form-control"
                        id="description"
                        maxLength="255"
                        value={this.state.description}
                        onChange={this.onChangeDescription}
                        name="description"
                    />
                    </div>

                    <button onClick={this.saveProject} className="btn btn-primary">
                    Submit
                    </button>
                </div>
                )}
            </div>
        );
    }
}