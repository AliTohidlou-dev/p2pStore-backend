const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name:{type:String,required:true, unique: true},
  slug:{type:String,required:true, index:true, unique: true},
  icon:{type:String,required:true},
  parent:{type: mongoose.Schema.Types.ObjectId,ref:"Category"},
  parents:{type:[mongoose.Schema.Types.ObjectId],ref:"Category", default:[]}
},{
  timestamps:true,
  versionKey:false,
  id:false,
  toJSON:{virtuals:true},
  toObject:{virtuals:true}
})
categorySchema.virtual('children',{
  ref:'Category',
  localField:"_id",
  foreignField:"parent"
})
function addChildren(next) {
  // ! به مونگوز میگه هر وقت صدات کردیم children هم بیار
  this.populate([{ path: "children" }]);
  next();
}

categorySchema.pre("find",addChildren).pre("findOne",addChildren)
const Category = mongoose.model('Category', categorySchema);

module.exports = Category;