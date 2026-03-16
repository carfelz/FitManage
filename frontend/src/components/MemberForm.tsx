import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { MemberRegistrationView } from './member/form/MemberRegistrationView';

export const MemberForm: React.FC = () => {
  const { createMember, loading } = useAppStore();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMember(formData);
      setFormData({ firstName: '', lastName: '', email: '' });
      alert('Member registered successfully!');
    } catch {
      // Error is handled by the global store error state
    }
  };

  return (
    <MemberRegistrationView 
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleSubmit}
      loading={loading}
    />
  );
};
