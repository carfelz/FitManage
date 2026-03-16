import { Router } from 'express';
import * as memberController from '../controllers/memberController';
import * as membershipController from '../controllers/membershipController';
import * as checkInController from '../controllers/checkInController';

const router = Router();

/**
 * @swagger
 * /api/members:
 *   post:
 *     summary: Create a new member
 *     tags: [Members]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: Member created successfully
 */
router.post('/members', memberController.createMember);

/**
 * @swagger
 * /api/members:
 *   get:
 *     summary: List and search members
 *     tags: [Members]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: Search by name or email
 *     responses:
 *       200:
 *         description: List of members
 */
router.get('/members', memberController.listMembers);

/**
 * @swagger
 * /api/members/{id}/summary:
 *   get:
 *     summary: Get member summary
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member summary
 */
router.get('/members/:id/summary', memberController.getMemberSummary);

/**
 * @swagger
 * /api/members/{id}:
 *   delete:
 *     summary: Delete a member
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Member deleted
 *       400:
 *         description: Cannot delete member with active membership
 */
router.delete('/members/:id', memberController.deleteMember);

/**
 * @swagger
 * /api/plans:
 *   get:
 *     summary: List membership plans
 *     tags: [Plans]
 *     responses:
 *       200:
 *         description: List of plans
 */
router.get('/plans', membershipController.listPlans);

/**
 * @swagger
 * /api/memberships:
 *   post:
 *     summary: Assign a plan to a member
 *     tags: [Memberships]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               memberId:
 *                 type: string
 *               planId:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Membership assigned
 */
router.post('/memberships', membershipController.assignMembership);

/**
 * @swagger
 * /api/memberships/{id}/cancel:
 *   post:
 *     summary: Cancel a membership
 *     tags: [Memberships]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Membership canceled
 */
router.post('/memberships/:id/cancel', membershipController.cancelMembership);

/**
 * @swagger
 * /api/check-ins:
 *   post:
 *     summary: Record a member check-in
 *     tags: [Check-ins]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               memberId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Check-in recorded
 */
router.post('/check-ins', checkInController.recordCheckIn);

export default router;
