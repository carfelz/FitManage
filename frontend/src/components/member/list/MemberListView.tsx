import React from 'react';
import { Member } from '../../../types';
import { MemberItem } from './MemberItem';
import { MemberSearch } from './MemberSearch';
import { Card } from '../../ui';

interface MemberListViewProps {
  members: Member[];
  loading: boolean;
  query: string;
  setQuery: (q: string) => void;
  onSelectMember: (id: string) => void;
}

export const MemberListView: React.FC<MemberListViewProps> = ({
  members,
  loading,
  query,
  setQuery,
  onSelectMember,
}) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <MemberSearch value={query} onChange={setQuery} />

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex flex-col gap-3">
          {members.length === 0 && !loading && (
            <p className="text-center text-text-muted italic">No members found.</p>
          )}
          {members.map((member) => (
            <MemberItem 
              key={member.id} 
              member={member} 
              onClick={() => onSelectMember(member.id)} 
            />
          ))}
        </div>
      </div>
    </Card>
  );
};
