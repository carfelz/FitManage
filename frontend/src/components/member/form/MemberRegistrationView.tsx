import React from 'react';
import { UserPlus } from 'lucide-react';
import { Card, Input, Button } from '../../ui';

interface MemberRegistrationViewProps {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
  };
  setFormData: (data: { firstName: string; lastName: string; email: string }) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

export const MemberRegistrationView: React.FC<MemberRegistrationViewProps> = ({
  formData,
  setFormData,
  onSubmit,
  loading,
}) => {
  return (
    <Card>
      <div className="flex items-center gap-2 mb-6">
        <UserPlus size={24} className="text-primary" />
        <h2 className="m-0 text-xl font-bold">Register New Member</h2>
      </div>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label="First Name"
          required
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          placeholder="John"
        />
        <Input
          label="Last Name"
          required
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          placeholder="Doe"
        />
        <Input
          label="Email Address"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="john.doe@example.com"
        />
        <Button type="submit" loading={loading} className="mt-2">
          Create Member
        </Button>
      </form>
    </Card>
  );
};
