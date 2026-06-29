export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const cookieHeader = req.headers.cookie;

    if (!authHeader && !cookieHeader) {
      return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
    }

    const headers = {};
    if (authHeader) headers.authorization = authHeader;
    if (cookieHeader) headers.cookie = cookieHeader;

    // Call Better Auth session endpoint
    // Assuming Next.js runs on port 3001 as specified in package.json dev script
    const response = await fetch("http://localhost:3001/api/auth/get-session", {
      headers
    });

    if (!response.ok) {
      return res.status(401).json({ success: false, message: "Unauthorized: Invalid session" });
    }

    const sessionData = await response.json();
    
    if (!sessionData || !sessionData.session) {
      return res.status(401).json({ success: false, message: "Unauthorized: Invalid session" });
    }

    req.user = sessionData.user;
    req.session = sessionData.session;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    return res.status(500).json({ success: false, message: "Internal server error during authentication" });
  }
};
