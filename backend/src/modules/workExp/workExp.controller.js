import * as workExpService from "./workExp.service.js";

export const create = async (req, res) => {
  try {
    const workExp = await workExpService.createWorkExp(req.body);
    res.status(201).json({ success: true, data: workExp });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const workExps = await workExpService.getAllWorkExp();
    res.status(200).json({ success: true, data: workExps });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const workExp = await workExpService.getWorkExpById(req.params.id);
    if (!workExp) {
      return res.status(404).json({ success: false, message: "Work experience not found" });
    }
    res.status(200).json({ success: true, data: workExp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const workExp = await workExpService.updateWorkExp(req.params.id, req.body);
    if (!workExp) {
      return res.status(404).json({ success: false, message: "Work experience not found" });
    }
    res.status(200).json({ success: true, data: workExp });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const workExp = await workExpService.deleteWorkExp(req.params.id);
    if (!workExp) {
      return res.status(404).json({ success: false, message: "Work experience not found" });
    }
    res.status(200).json({ success: true, message: "Work experience deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
