import SocialLink from "./socialLink.schema.js";

export const createSocialLink = async (data) => {
  return await SocialLink.create(data);
};

export const getAllSocialLinks = async (filter = {}) => {
  return await SocialLink.find(filter).sort({ platform: 1 });
};

export const getSocialLinkById = async (id) => {
  return await SocialLink.findById(id);
};

export const updateSocialLink = async (id, data) => {
  return await SocialLink.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteSocialLink = async (id) => {
  return await SocialLink.findByIdAndDelete(id);
};
