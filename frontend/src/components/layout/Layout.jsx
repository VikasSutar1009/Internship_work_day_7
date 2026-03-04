import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Dashboard from "../../pages/Dashboard";
import "../../styles/layout.css";

const Layout = () => {
    const [projects, setProjects] = useState([]);

    const fetchProjects = async () => {
        const res = await API.get("/projects");
        setProjects(res.data);
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    return (
        <div className="layout">
            <Sidebar/>
            <div className="main">
                <Navbar/>
                <Dashboard 
                    projects={projects} 
                    fetchProjects={fetchProjects} 
                />
            </div>
        </div>
    );
};

export default Layout;