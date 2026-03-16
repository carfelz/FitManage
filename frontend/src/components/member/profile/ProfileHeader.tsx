import React from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '../../ui';
import { Member } from '../../../types';

interface ProfileHeaderProps {
  member: Member;
  onDelete: () => void;
  deleteDisabled: boolean;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ member, onDelete, deleteDisabled }) => {
  return (
    <div className="border-b border-white/10 pb-4 flex justify-between items-start">
      <div>
        <h2 className="m-0 text-2xl font-bold text-text-main">{member.firstName} {member.lastName}</h2>
        <p className="text-text-muted mt-1">{member.email}</p>
      </div>
      <Button 
        variant="danger" 
        onClick={onDelete}
        disabled={deleteDisabled}
        title={deleteDisabled ? "Cannot delete member with an active membership" : "Delete Member"}
        className="px-3 py-2"
      >
        <Trash2 size={18} />
        <span className="hidden sm:inline">Delete Member</span>
      </Button>
    </div>
  );
};
