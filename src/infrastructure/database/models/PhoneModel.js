import { Schema, model } from "mongoose";

const phoneSchema = new Schema({
  name:   { type: String, required: true, unique: true },
  releaseYear: { type: Number, required: true },
});

export default model("Phone", phoneSchema);