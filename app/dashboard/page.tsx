import { getProjects } from "../projects/api";

const Dashboard = async () => {
  const projects = await getProjects();
  console.log(projects);
  return (
    <div>
      <h1>this is dashboard</h1>
    </div>
  );
};

export default Dashboard;
