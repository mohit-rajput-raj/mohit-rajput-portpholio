import Certificate from "./certificate.schema.js";

export const createCertificate = async (data) => {
  return await Certificate.create(data);
};

export const getAllCertificates = async (filter = {}) => {
  return await Certificate.find(filter).sort({ issueDate: -1, createdAt: -1 });
};

export const getCertificateById = async (id) => {
  return await Certificate.findById(id);
};

export const updateCertificate = async (id, data) => {
  return await Certificate.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteCertificate = async (id) => {
  return await Certificate.findByIdAndDelete(id);
};
