import { getProjects } from "./api";

export const dynamic = "force-dynamic";
const Projects = async () => {
  const projects = await getProjects();
  console.log(projects);
  return (
    <div>
      {/* <h1>projects</h1> */}
      <div className="project-table">
        <table>
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project: any) => (
              <tr key={project.id}>
                <td>{project.title}</td>
                <td>
                  <span
                    className={`px-2 p-1 text-center text-white text-sm rounded-full ${project.status === "active" ? "bg-blue-700" : project.status === "completed" ? "bg-orange-400" : "bg-amber-700"}`}
                  >
                    {project.status}
                  </span>
                </td>
                <td>{project.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Projects;
