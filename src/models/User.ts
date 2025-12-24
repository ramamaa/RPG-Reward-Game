// src/models/User.ts
import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  id: String,
  name: String,
  type: String,
});

const UserSchema = new mongoose.Schema({
  coins: Number,
  level: Number,
  xp: Number,
  inventory: [ItemSchema],
  equipped: Object,
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
