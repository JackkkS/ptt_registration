const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    first_name: { 
        type: String, 
        required: true,
        trim: true 
    },
    last_name: { 
        type: String, 
        required: true,
        trim: true 
    },
    phone: { 
        type: String, 
        required: true,
        trim: true 
    },
    status: { 
        type: String, 
        enum: ["active", "deleted"],
        default: "active"
    },
  },
  {
    timestamps: {
        created_date: "created_date",
        modified_date: "modified_date",
    },
  }
);

registrationSchema.index({ created_date: -1 });
registrationSchema.index({ first_name: 1 });

module.exports = mongoose.model("Registration", registrationSchema);