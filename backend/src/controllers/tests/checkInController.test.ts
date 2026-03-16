import { recordCheckIn } from '../checkInController';
import prisma from '../../services/prismaService';
import { Request, Response } from 'express';

jest.mock('../../services/prismaService', () => ({
  __esModule: true,
  default: {
    member: {
      findUnique: jest.fn(),
    },
    membership: {
      findFirst: jest.fn(),
    },
    checkIn: {
      create: jest.fn(),
    },
  },
}));

describe('CheckInController', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  const VALID_MEMBER_ID = '123e4567-e89b-12d3-a456-426614174000';

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    req = {
      body: { memberId: VALID_MEMBER_ID },
    };
    res = {
      status: statusMock,
      json: jsonMock,
    } as unknown as Response;
  });

  it('should record a check-in successfully', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue({ id: VALID_MEMBER_ID });
    (prisma.membership.findFirst as jest.Mock).mockResolvedValue({ id: 'membership-id' });
    (prisma.checkIn.create as jest.Mock).mockResolvedValue({ id: 'checkin-id', memberId: VALID_MEMBER_ID });

    await recordCheckIn(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(201);
    expect(jsonMock).toHaveBeenCalledWith({ id: 'checkin-id', memberId: VALID_MEMBER_ID });
  });

  it('should return 404 if member does not exist', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue(null);

    await recordCheckIn(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(404);
    expect(jsonMock).toHaveBeenCalledWith({ error: 'Member not found' });
  });

  it('should return 403 if member has no active membership', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue({ id: VALID_MEMBER_ID });
    (prisma.membership.findFirst as jest.Mock).mockResolvedValue(null);

    await recordCheckIn(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(403);
    expect(jsonMock).toHaveBeenCalledWith({ error: 'Only members with an active membership can check in' });
  });

  it('should return 400 for invalid request body', async () => {
    req.body = {};

    await recordCheckIn(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(400);
  });
});
