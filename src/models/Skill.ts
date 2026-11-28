import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const SkillSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Technology name is required"],
      trim: true,
      minlength: [1, "Name is required"],
      maxlength: [60, "Name must be 60 characters or less"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Short explanation is required"],
      trim: true,
      minlength: [5, "Explanation must be at least 5 characters"],
      maxlength: [300, "Explanation must be 300 characters or less"],
    },
    icon: {
      type: String,
      trim: true,
      default: "code",
    },
  },
  {
    timestamps: true,
  }
);

export type SkillDocument = InferSchemaType<typeof SkillSchema> & {
  _id: mongoose.Types.ObjectId;
};

const Skill: Model<SkillDocument> =
  (mongoose.models.Skill as Model<SkillDocument> | undefined) ||
  mongoose.model<SkillDocument>("Skill", SkillSchema);

export default Skill;
