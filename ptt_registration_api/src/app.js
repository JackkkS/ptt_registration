require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const { errorResponse } = require("./utils/response");

const app = express();

connectDB();

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("PTT Registration API Running");
});

app.use("/api/registrations", require("./routes/registrationRoute"));
app.use("/api/admin", require("./routes/adminRoute"));

app.use((err, _req, res, _next) => {
  return errorResponse(
    res,
    err.message || "Internal Server Error",
    err.statusCode || 500
  );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
