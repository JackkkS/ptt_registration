const express = require("express");
const router = express.Router();
const { createRegistration, listRegistration, getSeatInfo } = require("../controllers/registrationController");

/**
 * @swagger
 * /api/registrations/seat-info:
 *   get:
 *     summary: Get seat info (remaining seats, total registered)
 *     tags: [Registrations]
 *     responses:
 *       200:
 *         description: Seat info
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         max_seats: { type: integer }
 *                         total_registered: { type: integer }
 *                         remaining_seats: { type: integer }
 */
router.get("/seat-info", getSeatInfo);

/**
 * @swagger
 * /api/registrations:
 *   post:
 *     summary: Register for the event
 *     tags: [Registrations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - phone
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: สมชาย
 *               last_name:
 *                 type: string
 *                 example: ใจดี
 *               phone:
 *                 type: string
 *                 example: "0812345678"
 *     responses:
 *       201:
 *         description: Registration created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Registration'
 *       400:
 *         description: Bad Request (missing fields / no seats / duplicate phone)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/", createRegistration);

/**
 * @swagger
 * /api/registrations:
 *   get:
 *     summary: List registrations (public — name & surname only)
 *     tags: [Registrations]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *         description: Records per page
 *       - in: query
 *         name: sort
 *         schema: { type: string, example: created_date }
 *         description: "Sort field: first_name | last_name | created_date | modified_date"
 *       - in: query
 *         name: order
 *         schema: { type: string, enum: [asc, desc], example: desc }
 *         description: Sort order
 *       - in: query
 *         name: keyword
 *         schema: { type: string, example: สมชาย }
 *         description: Search by first_name or last_name
 *     responses:
 *       200:
 *         description: Successful response
 */
router.get("/", listRegistration);

module.exports = router;
