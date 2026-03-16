import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import { MemberListView } from './member/list/MemberListView';

export interface MemberListProps {
  onSelectMember: (id: string) => void;
}

export const MemberList: React.FC<MemberListProps> = ({ onSelectMember }) => {
  const { members, fetchMembers, loading } = useAppStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchMembers(query);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query, fetchMembers]);

  return (
    <MemberListView 
      members={members}
      loading={loading}
      query={query}
      setQuery={setQuery}
      onSelectMember={onSelectMember}
    />
  );
};
