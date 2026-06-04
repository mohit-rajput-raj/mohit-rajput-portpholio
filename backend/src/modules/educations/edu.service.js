import Education from "./edu.schema.js";

export const createEducation = async (data) => {
  return await Education.create(data);
};

export const getAllEducations = async (filter = {}) => {
  return await Education.find(filter).sort({ startDate: -1 });
};

export const getEducationById = async (id) => {
  return await Education.findById(id);
};

export const updateEducation = async (id, data) => {
  return await Education.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteEducation = async (id) => {
  return await Education.findByIdAndDelete(id);
};
