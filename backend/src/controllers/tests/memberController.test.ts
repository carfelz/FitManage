import { createMember, deleteMember } from '../memberController';
import prisma from '../../services/prismaService';
import { Request, Response } from 'express';

jest.mock('../../services/prismaService', () => ({
  __esModule: true,
  default: {
    member: {
      create: jest.fn(),
      delete: jest.fn(),
      findUnique: jest.fn(),
    },
    membership: {
      findFirst: jest.fn(),
    },
  },
}));

describe('MemberController', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;
  let sendMock: jest.Mock;

  beforeEach(() => {
    jsonMock = jest.fn();
    sendMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock, send: sendMock });
    req = {
      body: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      },
      params: {},
    };
    res = {
      status: statusMock,
      json: jsonMock,
      send: sendMock,
    } as unknown as Response;
  });

  it('should create a member successfully', async () => {
    (prisma.member.create as jest.Mock).mockResolvedValue({
      id: '00000000-0000-0000-0000-000000000001',
      ...req.body,
    });

    await createMember(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(201);
    expect(jsonMock).toHaveBeenCalledWith(expect.objectContaining({ id: '00000000-0000-0000-0000-000000000001' }));
  });

  it('should return 400 for invalid data', async () => {
    req.body = { firstName: '' };

    await createMember(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(400);
  });

  it('should delete a member successfully when no active membership exists', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue({ id: '00000000-0000-0000-0000-000000000001' });
    (prisma.membership.findFirst as jest.Mock).mockResolvedValue(null);
    (prisma.member.delete as jest.Mock).mockResolvedValue({});

    req.params = { id: '00000000-0000-0000-0000-000000000001' };
    await deleteMember(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(204);
  });

  it('should return 404 when deleting a non-existent member', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue(null);

    req.params = { id: 'non-existent' };
    await deleteMember(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(404);
    expect(jsonMock).toHaveBeenCalledWith({ error: 'Member not found' });
  });

  it('should return 409 when deleting a member with an active membership', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue({ id: '00000000-0000-0000-0000-000000000001' });
    (prisma.membership.findFirst as jest.Mock).mockResolvedValue({ id: '00000000-0000-0000-0000-000000000003' });

    req.params = { id: '00000000-0000-0000-0000-000000000001' };
    await deleteMember(req as Request, res as Response);

    expect(statusMock).toHaveBeenCalledWith(409);
    expect(jsonMock).toHaveBeenCalledWith({ error: 'Cannot delete member with an active or unexpired membership' });
  });
});
