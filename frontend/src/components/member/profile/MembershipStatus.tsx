import React from 'react';
import { Award, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '../../ui';
import { MemberSummary, Plan } from '../../../types';

interface MembershipStatusProps {
  summary: MemberSummary;
  plans: Plan[];
  selectedPlanId: string;
  setSelectedPlanId: (id: string) => void;
  onAssign: () => void;
  onCancel: () => void;
  formatDate: (date: string | null) => string;
}

export const MembershipStatus: React.FC<MembershipStatusProps> = ({
  summary,
  plans,
  selectedPlanId,
  setSelectedPlanId,
  onAssign,
  onCancel,
  formatDate,
}) => {
  const isCanceled = summary.activeMembership?.status === 'CANCELED';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Award size={20} className="text-primary" />
        <h3 className="m-0 text-lg font-semibold">Current Membership</h3>
      </div>
      
      {summary.activeMembership ? (
        <div className={`p-4 rounded-lg border flex flex-col gap-2 ${
          isCanceled 
            ? 'bg-amber-500/10 border-amber-500/50' 
            : 'bg-green-500/10 border-green-500/50'
        }`}>
          <div className={`font-bold flex items-center gap-2 ${
            isCanceled ? 'text-amber-400' : 'text-green-400'
          }`}>
            <CheckCircle size={16} /> 
            {isCanceled ? `Active until ${formatDate(summary.activeMembership.endDate)}` : 'Active'}
          </div>
          <div className="text-sm text-text-muted">
            Plan: {summary.activeMembership.planName}
          </div>
          <div className="text-sm text-text-muted">
            Started: {formatDate(summary.activeMembership.startDate)}
          </div>
          {!isCanceled && (
            <Button variant="danger" onClick={onCancel} className="text-sm mt-2">
              Cancel Membership
            </Button>
          )}
          {isCanceled && (
            <div className="flex items-center gap-2 mt-2 text-amber-400 text-sm italic">
              <AlertCircle size={14} /> Pending Termination
            </div>
          )}
        </div>
      ) : (
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex flex-col gap-4">
          <div className="font-bold text-red-400 flex items-center gap-2">
            <XCircle size={16} /> 
            {summary.memberships.length > 0 && summary.memberships[0].status === 'CANCELED' 
              ? `Cancelled on ${formatDate(summary.memberships[0].canceledAt)}` 
              : 'No Active Membership'}
          </div>
          <div className="flex flex-col gap-2">
            <select 
              value={selectedPlanId} 
              onChange={(e) => setSelectedPlanId(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2 focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="">Select a plan</option>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>{plan.name} - ${plan.price}</option>
              ))}
            </select>
            <Button onClick={onAssign} className="w-full">
              Assign Plan
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
