import { projects } from "@/app/lib/data/projects";

export const GET = (request: Request) => {
  return Response.json(projects);
};
