import { Request, Response } from 'express';
import prisma from '../services/prismaService';
import { z } from 'zod';

const recordCheckInSchema = z.object({
  memberId: z.string().uuid(),
});

export const recordCheckIn = async (req: Request, res: Response) => {
  try {
    const { memberId } = recordCheckInSchema.parse(req.body);

    const member = await prisma.member.findUnique({ where: { id: memberId } });
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    const activeMembership = await prisma.membership.findFirst({
      where: {
        memberId,
        status: { in: ['ACTIVE', 'CANCELED'] },
        endDate: { gt: new Date() },
      },
    });

    if (!activeMembership) {
      return res.status(403).json({ error: 'Only members with an active membership can check in' });
    }

    const checkIn = await prisma.checkIn.create({
      data: { memberId },
    });

    res.status(201).json(checkIn);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.issues });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};
