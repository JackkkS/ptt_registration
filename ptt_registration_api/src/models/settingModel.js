const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    max_seats: {
      type: Number,
      required: true,
      min: 0,
      default: 100,
    },
  },
  { timestamps: false }
);

module.exports = mongoose.model("Setting", settingSchema);
