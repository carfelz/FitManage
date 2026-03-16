import { Request, Response } from 'express';
import prisma from '../services/prismaService';
import { z } from 'zod';

const assignMembershipSchema = z.object({
  memberId: z.string().uuid(),
  planId: z.string().uuid(),
  startDate: z.string().datetime(),
});

export const assignMembership = async (req: Request, res: Response) => {
  try {
    const { memberId, planId, startDate } = assignMembershipSchema.parse(req.body);

    const activeMembership = await prisma.membership.findFirst({
      where: {
        memberId,
        status: 'ACTIVE',
      },
    });

    if (activeMembership) {
      return res.status(409).json({ error: 'Member already has an active membership' });
    }

    const plan = await prisma.membershipPlan.findUnique({ where: { id: planId } });
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }

    const start = new Date(startDate);
    const end = new Date(start);
    end.setMonth(end.getMonth() + plan.durationMonths);

    const membership = await prisma.membership.create({
      data: {
        memberId,
        planId,
        startDate: start,
        endDate: end,
        status: 'ACTIVE',
      },
    });

    res.status(201).json(membership);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.issues });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

export const cancelMembership = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  try {
    const membership = await prisma.membership.findUnique({ where: { id } });
    if (!membership) {
      return res.status(404).json({ error: 'Membership not found' });
    }

    if (membership.status !== 'ACTIVE') {
      return res.status(422).json({ error: 'Membership is not active' });
    }

    const updatedMembership = await prisma.membership.update({
      where: { id },
      data: {
        status: 'CANCELED',
        canceledAt: new Date(),
      },
    });

    res.json(updatedMembership);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const listPlans = async (req: Request, res: Response) => {
  try {
    const plans = await prisma.membershipPlan.findMany();
    res.json(plans);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
