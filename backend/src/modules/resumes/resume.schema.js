import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    fileUrl: {
      type: String,
      required: true,
      trim: true,
    },
    version: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save hook: If this resume is set to active, unset all other active resumes.
resumeSchema.pre("save", async function (next) {
  if (this.isModified("isActive") && this.isActive === true) {
    await this.constructor.updateMany({ _id: { $ne: this._id } }, { isActive: false });
  }
  next();
});

// Pre-findOneAndUpdate hook: If isActive is updated to true, unset others.
resumeSchema.pre("findOneAndUpdate", async function (next) {
  const update = this.getUpdate();
  if (update && (update.isActive === true || (update.$set && update.$set.isActive === true))) {
    const docId = this.getQuery()._id;
    await this.model.updateMany({ _id: { $ne: docId } }, { isActive: false });
  }
  next();
});

const Resume = mongoose.model("Resume", resumeSchema);
export default Resume;
