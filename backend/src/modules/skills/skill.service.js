import Skill from "./skill.schema.js";

export const createSkill = async (data) => {
  return await Skill.create(data);
};

export const getAllSkills = async (filter = {}) => {
  return await Skill.find(filter).sort({ category: 1, order: 1, name: 1 });
};

export const getSkillById = async (id) => {
  return await Skill.findById(id);
};

export const updateSkill = async (id, data) => {
  return await Skill.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteSkill = async (id) => {
  return await Skill.findByIdAndDelete(id);
};
