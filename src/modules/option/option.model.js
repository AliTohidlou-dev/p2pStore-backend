const mongoose = require("mongoose");
const optionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    key: { type: String, required: true },
    type: {
      type: String,
      enum: ["String", "Number", "Array", "Boolean"],
      required: true,
    },
    placeHolder: { type: String, required: true },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    required: { type:Boolean, default: 'false' },
    enumValues: { type: [String], default: [] },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

const Option = mongoose.model("Option", optionSchema);
module.exports = Option;
