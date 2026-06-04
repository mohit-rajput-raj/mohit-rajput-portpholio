import * as socialLinkService from "./socialLink.service.js";

export const create = async (req, res) => {
  try {
    const socialLink = await socialLinkService.createSocialLink(req.body);
    res.status(201).json({ success: true, data: socialLink });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const socialLinks = await socialLinkService.getAllSocialLinks();
    res.status(200).json({ success: true, data: socialLinks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const socialLink = await socialLinkService.getSocialLinkById(req.params.id);
    if (!socialLink) {
      return res.status(404).json({ success: false, message: "Social link not found" });
    }
    res.status(200).json({ success: true, data: socialLink });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const socialLink = await socialLinkService.updateSocialLink(req.params.id, req.body);
    if (!socialLink) {
      return res.status(404).json({ success: false, message: "Social link not found" });
    }
    res.status(200).json({ success: true, data: socialLink });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const socialLink = await socialLinkService.deleteSocialLink(req.params.id);
    if (!socialLink) {
      return res.status(404).json({ success: false, message: "Social link not found" });
    }
    res.status(200).json({ success: true, message: "Social link deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
