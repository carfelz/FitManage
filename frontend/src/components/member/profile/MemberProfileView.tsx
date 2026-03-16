import { useState } from 'react';
import { ProfileHeader } from './ProfileHeader';
import { MembershipStatus } from './MembershipStatus';
import { StatsGrid } from './StatsGrid';
import { HistoryTable } from './HistoryTable';
import { ActivityHistory } from './ActivityHistory';
import { Card } from '../../ui';
import { AlertCircle, ChevronDown, ChevronRight } from 'lucide-react';
import { MemberSummary, Plan } from '../../../types';

interface MemberProfileViewProps {
  summary: MemberSummary;
  plans: Plan[];
  loading: boolean;
  selectedPlanId: string;
  setSelectedPlanId: (id: string) => void;
  onAssignPlan: () => void;
  onCancelMembership: () => void;
  onCheckIn: () => void;
  onDeleteMember: () => void;
  formatDate: (date: string | null) => string;
  error: string | null;
}

export const MemberProfileView: React.FC<MemberProfileViewProps> = ({
  summary,
  plans,
  loading,
  selectedPlanId,
  setSelectedPlanId,
  onAssignPlan,
  onCancelMembership,
  onCheckIn,
  onDeleteMember,
  formatDate,
  error,
}) => {
  const [activitiesExpanded, setActivitiesExpanded] = useState(true);
  const [historyExpanded, setHistoryExpanded] = useState(false);

  const isActive = summary.activeMembership && new Date(summary.activeMembership.endDate) > new Date();

  return (
    <Card className="flex flex-col gap-8 h-full overflow-y-auto custom-scrollbar">
      <ProfileHeader 
        member={summary.member} 
        onDelete={onDeleteMember} 
        deleteDisabled={isActive ?? false} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MembershipStatus 
          summary={summary}
          plans={plans}
          selectedPlanId={selectedPlanId}
          setSelectedPlanId={setSelectedPlanId}
          onAssign={onAssignPlan}
          onCancel={onCancelMembership}
          formatDate={formatDate}
        />

        <StatsGrid 
          lastCheckIn={summary.lastCheckIn}
          checkInCount={summary.checkInCountLast30Days}
          onCheckIn={onCheckIn}
          isActive={isActive ?? false}
          loading={loading}
        />
      </div>

      <div className="flex flex-col gap-4">
        <button 
          onClick={() => setActivitiesExpanded(!activitiesExpanded)}
          className="flex items-center gap-2 text-lg font-semibold text-white hover:text-primary transition-colors w-fit"
        >
          {activitiesExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          Member's activities
        </button>
        {activitiesExpanded && (
          <ActivityHistory checkIns={summary.checkIns} />
        )}
      </div>

      <div className="flex flex-col gap-4">
        <button 
          onClick={() => setHistoryExpanded(!historyExpanded)}
          className="flex items-center gap-2 text-lg font-semibold text-white hover:text-primary transition-colors w-fit"
        >
          {historyExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          Membership History
        </button>
        {historyExpanded && (
          <HistoryTable memberships={summary.memberships} formatDate={formatDate} />
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20 text-sm mt-4 flex items-center gap-2">
          <AlertCircle size={16} />
          {error}
        </div>
      )}
    </Card>
  );
};
