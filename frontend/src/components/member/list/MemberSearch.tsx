import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '../../ui';

interface MemberSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const MemberSearch: React.FC<MemberSearchProps> = ({ value, onChange }) => {
  return (
    <div className="relative mb-6">
      <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
      <Input
        id='search-input'
        type="text"
        placeholder="Search members"
        className="w-full pr-10"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
