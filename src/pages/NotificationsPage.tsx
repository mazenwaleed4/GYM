import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Check, Flame, Trophy, Calendar, LineChart, Trash2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useApp } from '../context/AppContext';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, clearNotifications } = useApp();
  const navigate = useNavigate();

  const getIcon = (type: string) => {
    switch (type) {
      case 'streak':
        return <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />;
      case 'pr':
        return <Trophy className="w-5 h-5 text-amber-400" />;
      case 'workout':
        return <Calendar className="w-5 h-5 text-emerald-400" />;
      case 'progress':
        return <LineChart className="w-5 h-5 text-cyan-400" />;
      default:
        return <Bell className="w-5 h-5 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-400" />
            Notifications & Alerts
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Stay informed about streak achievements, PR breakdowns, and workout schedules.
          </p>
        </div>

        {notifications.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearNotifications} icon={<Trash2 className="w-4 h-4" />}>
            Clear All
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <Card className="text-center py-12 space-y-3">
          <Bell className="w-10 h-10 text-zinc-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No notifications</h3>
          <p className="text-xs text-zinc-400">You are all caught up on your workout alerts.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card
              key={n.id}
              onClick={() => {
                markNotificationRead(n.id);
                if (n.actionUrl) navigate(n.actionUrl);
              }}
              hoverEffect
              className={`flex items-start justify-between gap-4 transition-all ${
                !n.isRead ? 'border-emerald-500/40 bg-emerald-500/5' : ''
              }`}
            >
              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 shrink-0">
                  {getIcon(n.type)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white">{n.title}</h4>
                    {!n.isRead && <Badge variant="emerald" size="sm">NEW</Badge>}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-zinc-500 font-mono block">{n.timestamp}</span>
                </div>
              </div>

              {!n.isRead && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markNotificationRead(n.id);
                  }}
                  className="p-1.5 text-zinc-400 hover:text-emerald-400 rounded-lg hover:bg-zinc-800 transition-colors"
                  title="Mark as read"
                >
                  <Check className="w-4 h-4" />
                </button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
