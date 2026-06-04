import Project from "./project.schema.js";

export const createProject = async (data) => {
  return await Project.create(data);
};

export const getAllProjects = async (filter = {}) => {
  return await Project.find(filter).sort({ order: 1, createdAt: -1 });
};

export const getProjectById = async (id) => {
  return await Project.findById(id);
};

export const updateProject = async (id, data) => {
  return await Project.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteProject = async (id) => {
  return await Project.findByIdAndDelete(id);
};
