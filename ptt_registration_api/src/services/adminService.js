const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Registration = require("../models/registrationModel");
const Setting = require("../models/settingModel");

const login = (username, password) => {
  if (
    username !== process.env.ADMIN_USERNAME ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    const error = new Error("Invalid username or password");
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "8h" }
  );

  return { token };
};

const listRegistration = async ({ page, limit, sortField, sortOrder, keyword }) => {
  const skip = (page - 1) * limit;

  const query = { status: "active" };
  if (keyword) {
    const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escaped = escape(keyword);
    const parts = keyword.trim().split(/\s+/).filter(Boolean);

    query.$or = [
      { first_name: { $regex: escaped, $options: "i" } },
      { last_name: { $regex: escaped, $options: "i" } },
      { phone: { $regex: escaped, $options: "i" } },
      {
        $expr: {
          $regexMatch: {
            input: { $concat: ["$first_name", " ", "$last_name"] },
            regex: escaped,
            options: "i",
          },
        },
      },
    ];

    if (parts.length >= 2) {
      query.$or.push({
        $and: [
          { first_name: { $regex: escape(parts[0]), $options: "i" } },
          { last_name: { $regex: escape(parts.slice(1).join(" ")), $options: "i" } },
        ],
      });
    }
  }

  const sortObj = { [sortField]: sortOrder };

  const [data, total] = await Promise.all([
    Registration.find(query)
      .select("_id first_name last_name phone created_date")
      .sort(sortObj)
      .skip(skip)
      .limit(limit),
    Registration.countDocuments(query),
  ]);

  return { data, total, page, limit };
};

const getSeatInfo = async () => {
  const setting = await Setting.findOne({});
  const max_seats = setting ? setting.max_seats : null;
  const total_registered = await Registration.countDocuments({ status: "active" });
  const remaining_seats = max_seats !== null ? Math.max(max_seats - total_registered, 0) : null;

  return { max_seats, total_registered, remaining_seats };
};

const updateMaxSeats = async (max_seats) => {
  const setting = await Setting.findOneAndUpdate(
    {},
    { max_seats },
    { upsert: true, new: true }
  );
  return setting;
};

const deleteRegistration = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid registration ID");
    error.statusCode = 400;
    throw error;
  }

  const registration = await Registration.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id), status: "active" },
    { status: "deleted" },
    { new: true }
  );

  if (!registration) {
    const error = new Error("Registration not found");
    error.statusCode = 404;
    throw error;
  }

  return registration;
};

module.exports = {
  login,
  listRegistration,
  getSeatInfo,
  updateMaxSeats,
  deleteRegistration,
};
