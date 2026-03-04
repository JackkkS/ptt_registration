const Registration = require("../models/registrationModel");
const Setting = require("../models/settingModel");

const createRegistration = async (payload) => {
  const setting = await Setting.findOne({});
  if (!setting) {
    const error = new Error("ยังไม่ได้กำหนดจำนวนที่นั่ง กรุณาติดต่อผู้ดูแลระบบ");
    error.statusCode = 400;
    throw error;
  }
  const totalRegistered = await Registration.countDocuments({ status: "active" });
  if (totalRegistered >= setting.max_seats) {
    const error = new Error("No seats available");
    error.statusCode = 400;
    throw error;
  }

  const existingPhone = await Registration.findOne({
    phone: payload.phone,
    status: "active",
  });

  if (existingPhone) {
    const error = new Error("Phone number already registered");
    error.statusCode = 400;
    throw error;
  }

  const newRegistration = await Registration.create(payload);
  return newRegistration;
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
      .select("first_name last_name created_date")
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

module.exports = {
  createRegistration,
  listRegistration,
  getSeatInfo,
};
