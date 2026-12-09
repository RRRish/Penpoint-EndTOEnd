import mongoose from "mongoose";

const pageSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    reqired: true,
  },
  file: {
    type: String,
  },
  authId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
});

const PageModel=mongoose.model("PageContent", pageSchema);

export default PageModel;