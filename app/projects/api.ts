export const getProjects = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/projects", {
      cache: "no-cache",
    });
    return res.json();
  } catch (err) {
    throw err;
  }
};
