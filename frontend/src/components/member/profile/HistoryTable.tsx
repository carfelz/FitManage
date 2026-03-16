import React from 'react';
import { Calendar } from 'lucide-react';
import { Badge } from '../../ui';
import { Membership } from '../../../types';

interface HistoryTableProps {
  memberships: Membership[];
  formatDate: (date: string | null) => string;
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ memberships, formatDate }) => {
  return (
    <div className="mt-4">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-text-main/90">
        <Calendar size={20} className="text-primary" />
        <span>Membership History</span>
      </h3>
      {memberships.length > 0 ? (
        <div className="overflow-x-auto rounded-lg border border-white/5 bg-slate-800/30">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-slate-700/30 text-text-muted">
                <th className="p-3 font-medium">Plan</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Started</th>
                <th className="p-3 font-medium">Expires</th>
                <th className="p-3 font-medium text-center">Canceled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {memberships.map((m) => (
                <tr key={m.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-semibold text-text-main">{m.planName}</td>
                  <td className="p-3">
                    <Badge variant={m.status === 'ACTIVE' && new Date(m.endDate) > new Date() ? 'success' : 'muted'}>
                      {m.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-text-muted">{formatDate(m.startDate)}</td>
                  <td className="p-3 text-text-muted">{formatDate(m.endDate)}</td>
                  <td className="p-3 text-text-muted text-center">{m.canceledAt ? formatDate(m.canceledAt) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-text-muted text-sm italic">No membership history found.</p>
      )}
    </div>
  );
};
