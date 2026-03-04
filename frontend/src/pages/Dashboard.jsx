import Table from "../components/ui/Table";
import CreateProject from "../components/ui/Form";

const Dashboard = ({ projects, fetchProjects }) => {
    return (
        <div style={{ padding:"20px" }}>
            <CreateProject fetchProjects={fetchProjects} />
            <Table projects={projects} />
        </div>
    );
};

export default Dashboard;