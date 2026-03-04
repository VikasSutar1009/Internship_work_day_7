import React, { useState } from "react";
import API from "../../api/axios";
import "../../styles/form.css";

const CreateProject = ({ fetchProjects }) => {
    const [project_id, setProjectId] = useState("");
    const [project_name, setProjectName] = useState("");
    const [client_id, setClientId] = useState("");
    const [budget, setBudget] = useState("");
    const [start_date, setStartDate] = useState("");
    const [end_date, setEndDate] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        await API.post("/projects", {
            project_id,
            project_name,
            client_id,
            budget,
            start_date,
            end_date,
        });

        setProjectId("");
        setProjectName("");
        setClientId("");
        setBudget("");
        setStartDate("");
        setEndDate("");
        fetchProjects();
    };

    return (
        <div>
            <h2>Project Form</h2>
            <form onSubmit={handleSubmit}>
                 <input 
                type="number"
                placeholder="Project id"
                value={project_id}
                onChange={(e) => setProjectId(e.target.value)}
                required
                />

                <input 
                type="text"
                placeholder="Project Name"
                value={project_name}
                onChange={(e) => setProjectName(e.target.value)}
                required
                />

                <input 
                type="number"
                placeholder="client id"
                value={client_id}
                onChange={(e) => setClientId(e.target.value)}
                required
                />

                <input 
                type="number"
                placeholder="Budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
                />

                <input 
                type="date"
                placeholder="Start Date"
                value={start_date}
                onChange={(e) => setStartDate(e.target.value)}
                required
                />

                <input 
                type="date"
                placeholder="End Date"
                value={end_date}
                onChange={(e) => setEndDate(e.target.value)}
                required
                />

                <button type="submit">Add Project</button>
            </form>
        </div>
    );
};

export default CreateProject;