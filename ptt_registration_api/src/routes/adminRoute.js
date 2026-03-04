const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const authMiddleware = require("../middlewares/auth_middleware");

/**
 * @swagger
 * /api/admin/login:
 *   post:
 *     summary: Admin login
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: admin1234
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       401:
 *         description: Invalid credentials
 */
router.post("/login", adminController.login);

/**
 * @swagger
 * /api/admin/registrations:
 *   get:
 *     summary: List all registrations (admin — includes phone)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *       - in: query
 *         name: sort
 *         schema: { type: string, example: created_date }
 *       - in: query
 *         name: order
 *         schema: { type: string, enum: [asc, desc], example: desc }
 *       - in: query
 *         name: keyword
 *         schema: { type: string, example: john }
 *     responses:
 *       200:
 *         description: Successful response
 *       401:
 *         description: Unauthorized
 */
router.get("/registrations", authMiddleware, adminController.listRegistration);

/**
 * @swagger
 * /api/admin/settings:
 *   get:
 *     summary: Get seat settings and stats
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns max_seats, total_registered, remaining_seats
 *       401:
 *         description: Unauthorized
 */
router.get("/settings", authMiddleware, adminController.getSeatInfo);

/**
 * @swagger
 * /api/admin/settings:
 *   put:
 *     summary: Update max seats
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - max_seats
 *             properties:
 *               max_seats:
 *                 type: integer
 *                 example: 100
 *     responses:
 *       200:
 *         description: Settings updated
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.put("/settings", authMiddleware, adminController.updateMaxSeats);

/**
 * @swagger
 * /api/admin/registrations/{id}:
 *   delete:
 *     summary: Soft delete a registration (set status to deleted)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Registration deleted
 *       404:
 *         description: Not found
 *       401:
 *         description: Unauthorized
 */
router.delete("/registrations/:id", authMiddleware, adminController.deleteRegistration);

module.exports = router;
