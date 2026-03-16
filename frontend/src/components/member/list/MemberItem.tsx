import React from 'react';
import { User, ChevronRight } from 'lucide-react';
import { Member } from '../../../types';

interface MemberItemProps {
  member: Member;
  onClick: () => void;
}

export const MemberItem: React.FC<MemberItemProps> = ({ member, onClick }) => {
  return (
    <div
      className="group flex items-center justify-between p-4 bg-slate-700/50 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-slate-600/50"
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
          <User size={20} className="text-white" />
        </div>
        <div className="min-w-0">
          <div className="font-semibold truncate">{member.firstName} {member.lastName}</div>
          <div className="text-sm text-text-muted truncate">{member.email}</div>
        </div>
      </div>
      <ChevronRight size={20} className="text-text-muted shrink-0 group-hover:translate-x-1 transition-transform" />
    </div>
  );
};
