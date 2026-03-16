import React, { useState } from 'react';
import { MemberForm } from './components/MemberForm';
import { MemberList } from './components/MemberList';
import { MemberProfile } from './components/MemberProfile';
import { Dumbbell } from 'lucide-react';

const App: React.FC = () => {
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  return (
    <div className="app-container">
      <header className="flex items-center gap-4 mb-8 shrink-0">
        <div className="bg-primary p-3 rounded-xl">
          <Dumbbell size={32} className="text-white" />
        </div>
        <div>
          <h1 className="m-0 text-3xl font-bold">FitManage</h1>
          <p className="m-0 text-text-muted">Member Management Portal</p>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 min-h-0 flex-1 overflow-hidden pb-8">
        <div className="flex flex-col gap-8 min-h-0 overflow-hidden">
          <MemberForm />
          <MemberList onSelectMember={(id) => setSelectedMemberId(id)} />
        </div>

        <div className="min-h-0 overflow-hidden">
          {selectedMemberId ? (
            <MemberProfile memberId={selectedMemberId} />
          ) : (
            <div className="card flex flex-col items-center justify-center h-full text-text-muted">
              <Dumbbell size={64} className="opacity-20 mb-4" />
              <p>Select a member to view their profile and manage memberships.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
