import WorkExp from "./workExp.schema.js";

export const createWorkExp = async (data) => {
  return await WorkExp.create(data);
};

export const getAllWorkExp = async (filter = {}) => {
  return await WorkExp.find(filter).sort({ startDate: -1 });
};

export const getWorkExpById = async (id) => {
  return await WorkExp.findById(id);
};

export const updateWorkExp = async (id, data) => {
  return await WorkExp.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteWorkExp = async (id) => {
  return await WorkExp.findByIdAndDelete(id);
};
