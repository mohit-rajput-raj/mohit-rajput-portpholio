import * as eduService from "./edu.service.js";

export const create = async (req, res) => {
  try {
    const education = await eduService.createEducation(req.body);
    res.status(201).json({ success: true, data: education });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const educations = await eduService.getAllEducations();
    res.status(200).json({ success: true, data: educations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const education = await eduService.getEducationById(req.params.id);
    if (!education) {
      return res.status(404).json({ success: false, message: "Education record not found" });
    }
    res.status(200).json({ success: true, data: education });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const education = await eduService.updateEducation(req.params.id, req.body);
    if (!education) {
      return res.status(404).json({ success: false, message: "Education record not found" });
    }
    res.status(200).json({ success: true, data: education });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const education = await eduService.deleteEducation(req.params.id);
    if (!education) {
      return res.status(404).json({ success: false, message: "Education record not found" });
    }
    res.status(200).json({ success: true, message: "Education record deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
