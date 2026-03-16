import React, { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import { useAppStore } from '../store/appStore';
import { MemberSummary } from '../types';
import { MemberProfileView } from './member/profile/MemberProfileView';

interface MemberProfileProps {
  memberId: string;
  onDelete?: () => void;
}

export const MemberProfile: React.FC<MemberProfileProps> = ({ memberId, onDelete }) => {
  const { getMemberSummary, plans, fetchPlans, assignMembership, cancelMembership, recordCheckIn, deleteMember, error } = useAppStore();
  const [summary, setSummary] = useState<MemberSummary | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [loading, setLoading] = useState(false);

  const formatDate = (date: string | null) => date ? dayjs(date).format('MMM, ddd YY') : 'N/A';

  const loadSummary = useCallback(async () => {
    const data = await getMemberSummary(memberId);
    setSummary(data);
  }, [memberId, getMemberSummary]);

  useEffect(() => {
    const init = async () => {
      await loadSummary();
      await fetchPlans();
    };
    init();
  }, [fetchPlans, loadSummary]);

  const handleAssignPlan = async () => {
    if (!selectedPlanId) return;
    setLoading(true);
    await assignMembership(memberId, selectedPlanId, new Date().toISOString());
    await loadSummary();
    alert('Membership assigned!');
    setLoading(false);
  };

  const handleCancel = async () => {
    if (!summary || !summary.activeMembership) return;
    setLoading(true);
    await cancelMembership(summary.activeMembership.id);
    await loadSummary();
    alert('Membership canceled!');
    setLoading(false);
  };

  const handleCheckIn = async () => {
    setLoading(true);
    await recordCheckIn(memberId);
    await loadSummary();
    alert('Check-in recorded!');
    setLoading(false);
  };

  const handleDeleteMember = async () => {
    if (!window.confirm('Are you sure you want to delete this member? This action cannot be undone.')) return;
    setLoading(true);
    try {
      await deleteMember(memberId);
      if (onDelete) onDelete();
      alert('Member deleted successfully.');
    } catch {
      // Error handled by store
    }
    setLoading(false);
  };

  if (!summary) return <div className="p-8 text-center text-text-muted italic">Loading profile...</div>;

  return (
    <MemberProfileView 
      summary={summary}
      plans={plans}
      loading={loading}
      selectedPlanId={selectedPlanId}
      setSelectedPlanId={setSelectedPlanId}
      onAssignPlan={handleAssignPlan}
      onCancelMembership={handleCancel}
      onCheckIn={handleCheckIn}
      onDeleteMember={handleDeleteMember}
      formatDate={formatDate}
      error={error}
    />
  );
};
