import { Request, Response } from 'express';
import prisma from '../services/prismaService';
import { z } from 'zod';
import { MemberSummaryResponse } from '../models/memberModel';
import { MembershipStatus } from '@prisma/client';

const createMemberSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
});

export const createMember = async (req: Request, res: Response) => {
  try {
    const data = createMemberSchema.parse(req.body);
    const member = await prisma.member.create({ data });
    res.status(201).json(member);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.issues });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

export const listMembers = async (req: Request, res: Response) => {
  const query = req.query.query as string | undefined;
  try {
    const members = await prisma.member.findMany({
      where: query
        ? {
          OR: [
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } },
            { email: { contains: query, mode: 'insensitive' } },
          ],
        }
        : {},
      include: {
        memberships: {
          where: { status: 'ACTIVE' },
          include: { plan: true },
        },
      },
    });
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMemberSummary = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  try {
    const member = await prisma.member.findUnique({
      where: { id },
      include: {
        memberships: {
          include: { plan: true },
          orderBy: { createdAt: 'desc' },
        },
        checkIns: {
          orderBy: { timestamp: 'desc' },
        },
      },
    });

    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    const lastCheckIn = member.checkIns[0]?.timestamp || null;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const checkInCountLast30Days = member.checkIns.filter(
      (c) => new Date(c.timestamp) > thirtyDaysAgo
    ).length;

    const now = new Date();
    const activeMembership = member.memberships.find(
      (m) => (m.status === MembershipStatus.ACTIVE || m.status === MembershipStatus.CANCELED) && m.endDate && new Date(m.endDate) > now
    ) || null;

    const response: MemberSummaryResponse = {
      member: {
        id: member.id,
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
      },
      activeMembership: activeMembership ? {
        id: activeMembership.id,
        planName: activeMembership.plan.name,
        startDate: activeMembership.startDate,
        endDate: activeMembership.endDate,
        status: activeMembership.status,
        canceledAt: activeMembership.canceledAt,
      } : null,
      memberships: member.memberships.map((m) => ({
        id: m.id,
        planName: m.plan.name,
        startDate: m.startDate,
        endDate: m.endDate,
        status: m.status,
        canceledAt: m.canceledAt,
      })),
      checkIns: member.checkIns.map((c) => ({
        id: c.id,
        timestamp: c.timestamp,
      })),
      lastCheckIn,
      checkInCountLast30Days,
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteMember = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  try {
    const member = await prisma.member.findUnique({ where: { id } });
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    const now = new Date();
    const activeMembership = await prisma.membership.findFirst({
      where: {
        memberId: id,
        status: { in: ['ACTIVE', 'CANCELED'] },
        endDate: { gt: now },
      },
    });

    if (activeMembership) {
      return res.status(409).json({ error: 'Cannot delete member with an active or unexpired membership' });
    }

    await prisma.member.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
