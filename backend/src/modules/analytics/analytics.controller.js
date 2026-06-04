import * as analyticsService from "./analytics.service.js";

export const log = async (req, res) => {
  try {
    const trackingData = {
      ...req.body,
      ipAddress: req.body.ipAddress || req.ip || req.headers["x-forwarded-for"],
      userAgent: req.body.userAgent || req.headers["user-agent"],
    };
    
    const event = await analyticsService.logEvent(trackingData);
    res.status(201).json({ success: true, data: event });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getLogs = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const skip = parseInt(req.query.skip) || 0;
    const filter = {};
    
    if (req.query.eventType) {
      filter.eventType = req.query.eventType;
    }
    
    const events = await analyticsService.getEvents(filter, limit, skip);
    res.status(200).json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const summary = await analyticsService.getAnalyticsSummary();
    res.status(200).json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const clear = async (req, res) => {
  try {
    await analyticsService.clearAnalytics();
    res.status(200).json({ success: true, message: "Analytics logs cleared successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
