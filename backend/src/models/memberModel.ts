import { MembershipResponse } from './membershipModel';

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CheckInResponse {
  id: string;
  timestamp: Date;
}

export interface MemberSummaryResponse {
  member: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  activeMembership: MembershipResponse | null;
  memberships: MembershipResponse[];
  checkIns: CheckInResponse[];
  lastCheckIn: Date | null;
  checkInCountLast30Days: number;
}
