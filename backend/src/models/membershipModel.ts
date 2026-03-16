import { MembershipStatus } from '@prisma/client';

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  durationMonths: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Membership {
  id: string;
  memberId: string;
  planId: string;
  startDate: Date;
  endDate: Date | null;
  status: MembershipStatus;
  canceledAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  plan?: MembershipPlan;
}

export interface MembershipResponse {
  id: string;
  planName: string;
  startDate: Date;
  endDate: Date | null;
  status: MembershipStatus;
  canceledAt: Date | null;
}
