const { successResponse, errorResponse } = require("../utils/response");
const adminService = require("../services/adminService");

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return errorResponse(res, "username and password are required", 400);
    }

    const result = adminService.login(username, password);
    return successResponse(res, "Login successful", result, 200);
  } catch (err) {
    next(err);
  }
};

const listRegistration = async (req, res, next) => {
  try {
    const { sort, order, keyword } = req.query;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const allowedSortFields = ["first_name", "last_name", "phone", "created_date", "modified_date"];

    const sortField = allowedSortFields.includes(sort) ? sort : "created_date";
    const sortOrder = order === "asc" ? 1 : -1;

    const result = await adminService.listRegistration({ page, limit, sortField, sortOrder, keyword });
    return successResponse(res, "Found", result, 200);
  } catch (err) {
    next(err);
  }
};

const getSeatInfo = async (_req, res, next) => {
  try {
    const result = await adminService.getSeatInfo();
    return successResponse(res, "Found", result, 200);
  } catch (err) {
    next(err);
  }
};

const updateMaxSeats = async (req, res, next) => {
  try {
    const { max_seats } = req.body;

    if (max_seats === undefined || max_seats === null) {
      return errorResponse(res, "max_seats is required", 400);
    }

    if (!Number.isInteger(max_seats) || max_seats < 0) {
      return errorResponse(res, "max_seats must be a non-negative integer", 400);
    }

    const result = await adminService.updateMaxSeats(max_seats);
    return successResponse(res, "Settings updated", result, 200);
  } catch (err) {
    next(err);
  }
};

const deleteRegistration = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await adminService.deleteRegistration(id);
    return successResponse(res, "Registration deleted", result, 200);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  login,
  listRegistration,
  getSeatInfo,
  updateMaxSeats,
  deleteRegistration,
};
