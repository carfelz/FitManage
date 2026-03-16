export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  durationMonths: number;
}

export interface Membership {
  id: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: string;
  canceledAt: string | null;
}

export interface CheckIn {
  id: string;
  timestamp: string;
}

export interface MemberSummary {
  member: Member;
  activeMembership: Membership | null;
  memberships: Membership[];
  checkIns: CheckIn[];
  lastCheckIn: string | null;
  checkInCountLast30Days: number;
}
