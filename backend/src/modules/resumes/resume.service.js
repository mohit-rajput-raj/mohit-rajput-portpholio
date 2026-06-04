import Resume from "./resume.schema.js";

export const createResume = async (data) => {
  return await Resume.create(data);
};

export const getAllResumes = async (filter = {}) => {
  return await Resume.find(filter).sort({ createdAt: -1 });
};

export const getActiveResume = async () => {
  return await Resume.findOne({ isActive: true });
};

export const getResumeById = async (id) => {
  return await Resume.findById(id);
};

export const updateResume = async (id, data) => {
  // Use findOneAndUpdate to trigger the pre hook properly
  return await Resume.findOneAndUpdate({ _id: id }, data, { new: true, runValidators: true });
};

export const deleteResume = async (id) => {
  return await Resume.findByIdAndDelete(id);
};
