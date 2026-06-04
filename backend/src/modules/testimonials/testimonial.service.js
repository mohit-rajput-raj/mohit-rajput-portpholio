import Testimonial from "./testimonial.schema.js";

export const createTestimonial = async (data) => {
  return await Testimonial.create(data);
};

export const getAllTestimonials = async (filter = {}) => {
  return await Testimonial.find(filter).sort({ createdAt: -1 });
};

export const getTestimonialById = async (id) => {
  return await Testimonial.findById(id);
};

export const updateTestimonial = async (id, data) => {
  return await Testimonial.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteTestimonial = async (id) => {
  return await Testimonial.findByIdAndDelete(id);
};
