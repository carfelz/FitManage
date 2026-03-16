import React from 'react';
import { LogIn, Clock, Calendar } from 'lucide-react';
import dayjs from 'dayjs';
import { Button } from '../../ui';

interface StatsGridProps {
  lastCheckIn: string | null;
  checkInCount: number;
  onCheckIn: () => void;
  isActive: boolean;
  loading: boolean;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ 
  lastCheckIn, 
  checkInCount, 
  onCheckIn, 
  isActive, 
  loading 
}) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <LogIn size={20} className="text-primary" />
        <h3 className="m-0 text-lg font-semibold">Check-in Stats</h3>
      </div>
      
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-white/5 text-sm">
          <div className="flex items-center gap-2 text-text-muted">
            <Clock size={16} />
            <span>Last Check-in</span>
          </div>
          <div className="font-medium text-text-main">
            {lastCheckIn ? dayjs(lastCheckIn).format('MMM D, HH:mm') : 'Never'}
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-white/5 text-sm">
          <div className="flex items-center gap-2 text-text-muted">
            <Calendar size={16} />
            <span>Last 30 Days</span>
          </div>
          <div className="text-xl font-bold text-primary">
            {checkInCount}
          </div>
        </div>

        <Button 
          loading={loading}
          onClick={onCheckIn} 
          disabled={!isActive} 
          className="py-3 mt-1"
          title={!isActive ? "Active membership required to check in." : ""}
        >
          Record Check-in
        </Button>
      </div>
    </div>
  );
};
