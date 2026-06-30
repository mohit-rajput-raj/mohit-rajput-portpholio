import express, { urlencoded } from "express";
import dbconnect from "./src/lib/mongoose.js";
import dotenv from "dotenv";
import cors from "cors";

import eduRoutes from "./src/modules/educations/edu.route.js";
import projectRoutes from "./src/modules/projects/project.route.js";
import skillRoutes from "./src/modules/skills/skill.route.js";
import workExpRoutes from "./src/modules/workExp/workExp.route.js";
import messageRoutes from "./src/modules/messages/message.route.js";
import certificateRoutes from "./src/modules/certificates/certificate.route.js";
import socialLinkRoutes from "./src/modules/socialLinks/socialLink.route.js";
import blogRoutes from "./src/modules/blogs/blog.route.js";
import testimonialRoutes from "./src/modules/testimonials/testimonial.route.js";
import resumeRoutes from "./src/modules/resumes/resume.route.js";
import analyticsRoutes from "./src/modules/analytics/analytics.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(urlencoded({ extended: true }));

app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL_USER,
      process.env.FRONTEND_URL_ADMIN,
    ],
  })
);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/educations", eduRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/work-experience", workExpRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/social-links", socialLinkRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/analytics", analyticsRoutes);

async function startServer() {
  try {
    await dbconnect();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

startServer();