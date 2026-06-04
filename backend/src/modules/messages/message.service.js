import Message from "./message.schema.js";

export const createMessage = async (data) => {
  return await Message.create(data);
};

export const getAllMessages = async (filter = {}) => {
  return await Message.find(filter).sort({ createdAt: -1 });
};

export const getMessageById = async (id) => {
  return await Message.findById(id);
};

export const updateMessageStatus = async (id, isRead) => {
  return await Message.findByIdAndUpdate(id, { isRead }, { new: true });
};

export const deleteMessage = async (id) => {
  return await Message.findByIdAndDelete(id);
};
