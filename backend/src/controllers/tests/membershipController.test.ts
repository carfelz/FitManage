import { assignMembership, cancelMembership, listPlans } from '../membershipController';
import prisma from '../../services/prismaService';
import { Request, Response } from 'express';
import { MembershipStatus } from '@prisma/client';

jest.mock('../../services/prismaService', () => ({
  __esModule: true,
  default: {
    membership: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    membershipPlan: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
    },
  },
}));

describe('MembershipController', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  const VALID_MEMBER_ID = '123e4567-e89b-12d3-a456-426614174000';
  const VALID_PLAN_ID = '223e4567-e89b-12d3-a456-426614174001';
  const VALID_MEMBERSHIP_ID = '323e4567-e89b-12d3-a456-426614174002';

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    req = {};
    res = {
      status: statusMock,
      json: jsonMock,
    } as unknown as Response;
  });

  describe('assignMembership', () => {
    it('should assign a membership successfully', async () => {
      req.body = {
        memberId: VALID_MEMBER_ID,
        planId: VALID_PLAN_ID,
        startDate: new Date().toISOString(),
      };

      (prisma.membership.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.membershipPlan.findUnique as jest.Mock).mockResolvedValue({
        id: VALID_PLAN_ID,
        durationMonths: 12,
      });
      (prisma.membership.create as jest.Mock).mockResolvedValue({ id: VALID_MEMBERSHIP_ID });

      await assignMembership(req as Request, res as Response);

      expect(statusMock).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalledWith({ id: VALID_MEMBERSHIP_ID });
    });

    it('should return 409 if member already has an active membership', async () => {
      req.body = {
        memberId: VALID_MEMBER_ID,
        planId: VALID_PLAN_ID,
        startDate: new Date().toISOString(),
      };

      (prisma.membership.findFirst as jest.Mock).mockResolvedValue({ id: VALID_MEMBERSHIP_ID });

      await assignMembership(req as Request, res as Response);

      expect(statusMock).toHaveBeenCalledWith(409);
      expect(jsonMock).toHaveBeenCalledWith({ error: 'Member already has an active membership' });
    });
  });

  describe('cancelMembership', () => {
    it('should cancel a membership successfully', async () => {
      req.params = { id: VALID_MEMBERSHIP_ID };
      (prisma.membership.findUnique as jest.Mock).mockResolvedValue({
        id: VALID_MEMBERSHIP_ID,
        status: MembershipStatus.ACTIVE,
      });
      (prisma.membership.update as jest.Mock).mockResolvedValue({
        id: VALID_MEMBERSHIP_ID,
        status: MembershipStatus.CANCELED,
      });

      await cancelMembership(req as Request, res as Response);

      expect(jsonMock).toHaveBeenCalledWith(expect.objectContaining({ status: MembershipStatus.CANCELED }));
    });

    it('should return 404 if membership does not exist', async () => {
      req.params = { id: VALID_MEMBERSHIP_ID };
      (prisma.membership.findUnique as jest.Mock).mockResolvedValue(null);

      await cancelMembership(req as Request, res as Response);

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({ error: 'Membership not found' });
    });

    it('should return 422 if membership is not active', async () => {
      req.params = { id: VALID_MEMBERSHIP_ID };
      (prisma.membership.findUnique as jest.Mock).mockResolvedValue({
        id: VALID_MEMBERSHIP_ID,
        status: MembershipStatus.CANCELED,
      });

      await cancelMembership(req as Request, res as Response);

      expect(statusMock).toHaveBeenCalledWith(422);
      expect(jsonMock).toHaveBeenCalledWith({ error: 'Membership is not active' });
    });
  });

  describe('listPlans', () => {
    it('should list all plans', async () => {
      const plans = [{ id: VALID_PLAN_ID, name: 'Basic' }];
      (prisma.membershipPlan.findMany as jest.Mock).mockResolvedValue(plans);

      await listPlans(req as Request, res as Response);

      expect(jsonMock).toHaveBeenCalledWith(plans);
    });
  });
});
