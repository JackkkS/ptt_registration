const successResponse = (res, message, data = null, code = 200) => {
  return res.status(code).json({
    status: "success",
    message,
    data,
    code
  });
};

const errorResponse = (res, message = "Internal Server Error", code = 500) => {
  return res.status(code).json({
    status: "fail",
    message,
    data: {},
    code
  });
};

module.exports = {
  successResponse,
  errorResponse
};