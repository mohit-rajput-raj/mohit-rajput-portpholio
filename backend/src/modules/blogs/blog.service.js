import Blog from "./blog.schema.js";

export const createBlog = async (data) => {
  return await Blog.create(data);
};

export const getAllBlogs = async (filter = {}) => {
  return await Blog.find(filter).sort({ publishedAt: -1, createdAt: -1 });
};

export const getBlogBySlug = async (slug) => {
  return await Blog.findOne({ slug });
};

export const getBlogById = async (id) => {
  return await Blog.findById(id);
};

export const updateBlog = async (id, data) => {
  return await Blog.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const incrementViews = async (id) => {
  return await Blog.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
};

export const deleteBlog = async (id) => {
  return await Blog.findByIdAndDelete(id);
};
