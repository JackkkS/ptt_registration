const { successResponse, errorResponse } = require("../utils/response");
const registrationService = require("../services/registrationService");

const createRegistration = async (req, res, next) => {
  try {
    const { first_name, last_name, phone } = req.body;

    if (!first_name || !last_name || !phone) {
      return errorResponse(res, "first_name, last_name and phone are required", 400);
    }

    const result = await registrationService.createRegistration({ first_name, last_name, phone });

    return successResponse(res, "Registration created successfully", result, 201);
  } catch (err) {
    next(err);
  }
};

const listRegistration = async (req, res, next) => {
  try {
    const { sort, order, keyword } = req.query;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const allowedSortFields = ["first_name", "last_name", "created_date", "modified_date"];

    const sortField = allowedSortFields.includes(sort) ? sort : "created_date";
    const sortOrder = order === "asc" ? 1 : -1;

    const result = await registrationService.listRegistration({ page, limit, sortField, sortOrder, keyword });

    return successResponse(res, "Found", result, 200);
  } catch (err) {
    next(err);
  }
};

const getSeatInfo = async (_req, res, next) => {
  try {
    const result = await registrationService.getSeatInfo();
    return successResponse(res, "Found", result, 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createRegistration,
  listRegistration,
  getSeatInfo,
};
