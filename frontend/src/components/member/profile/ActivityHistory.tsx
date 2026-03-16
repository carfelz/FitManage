import React from 'react';
import { Calendar, Clock, LogIn } from 'lucide-react';
import dayjs from 'dayjs';
import { Card } from '../../ui';
import { CheckIn } from '../../../types';

interface ActivityHistoryProps {
  checkIns: CheckIn[];
}

export const ActivityHistory: React.FC<ActivityHistoryProps> = ({ checkIns }) => {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-text-muted">Date</th>
              <th className="px-6 py-4 text-sm font-semibold text-text-muted">Time</th>
              <th className="px-6 py-4 text-sm font-semibold text-text-muted text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {checkIns.length > 0 ? (
              checkIns.map((checkIn) => (
                <tr key={checkIn.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-secondary" />
                      {dayjs(checkIn.timestamp).format('MMM D, YYYY')}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-secondary" />
                      {dayjs(checkIn.timestamp).format('h:mm A')}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                      <LogIn size={12} />
                      Check-in
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-text-muted italic text-sm">
                  No check-in history found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
