import React from "react";
import "../../styles/table.css";

const Table = ({ projects }) => {
    return (
        <div className="container">
            <h2>Project Table</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Project Name</th>
                        <th>Client ID</th>
                        <th>Budget</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                    </tr>
                </thead>
                <tbody>
                    {projects && projects.length > 0 ? (
                        projects.map((project) => (
                            <tr key={project.project_id}>
                                <td>{project.project_id}</td>
                                <td>{project.project_name}</td>
                                <td>{project.client_id}</td>
                                <td>{project.budget}</td>
                                <td>{project.start_date}</td>
                                <td>{project.end_date}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No projects found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;