const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  category: { type: mongoose.Types.ObjectId, ref: "Category" },
  title: { type: String, required: true },
  content: { type: String, required: true},
  province: { type: String, required: true },
  city: { type: String, required: true },
  district:{ type: String, required: true },
  coordinate: {
    type: Array,
    required: true,
    default: [25.0762789, 54.8971458],
  },
  option:{ type: [mongoose.Schema.Types.ObjectId], ref: "Option", required: true}
});
const Post = mongoose.model('Post', postSchema);

module.exports = Post;
