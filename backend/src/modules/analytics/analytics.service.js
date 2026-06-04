import Analytics from "./analytics.schema.js";

export const logEvent = async (data) => {
  return await Analytics.create(data);
};

export const getEvents = async (filter = {}, limit = 100, skip = 0) => {
  return await Analytics.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);
};

export const getAnalyticsSummary = async () => {
  const totalEvents = await Analytics.countDocuments();
  const pageviews = await Analytics.countDocuments({ eventType: "pageview" });
  
  // Aggregate to get unique visitors by IP
  const uniqueVisitorsResult = await Analytics.aggregate([
    { $group: { _id: "$ipAddress" } },
    { $count: "count" }
  ]);
  const uniqueVisitors = uniqueVisitorsResult[0]?.count || 0;

  // Aggregate by eventType
  const eventTypesBreakdown = await Analytics.aggregate([
    { $group: { _id: "$eventType", count: { $sum: 1 } } }
  ]);

  // Aggregate by pageUrl
  const pagesBreakdown = await Analytics.aggregate([
    { $match: { eventType: "pageview" } },
    { $group: { _id: "$pageUrl", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 }
  ]);

  return {
    totalEvents,
    pageviews,
    uniqueVisitors,
    eventTypesBreakdown,
    pagesBreakdown,
  };
};

export const clearAnalytics = async () => {
  return await Analytics.deleteMany({});
};
