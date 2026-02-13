import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle, Info, AlertTriangle, Check } from "lucide-react";
import { mockNotifications, Notification } from "@/data/mockData";

const card = "bg-card rounded-xl border border-border shadow-sm";

const typeIcon: Record<Notification["type"], React.ElementType> = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
};

const typeColor: Record<Notification["type"], string> = {
  success: "text-success",
  info: "text-primary",
  warning: "text-warning",
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bell className="w-6 h-6" /> Notifications
          </h1>
          <p className="text-muted-foreground text-sm mt-1">{unread} unread notification{unread !== 1 ? "s" : ""}</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors">
            <Check className="w-4 h-4" /> Mark all read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((n, i) => {
          const Icon = typeIcon[n.type];
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => markAsRead(n.id)}
              className={`${card} p-4 flex items-start gap-4 cursor-pointer hover:shadow-md transition-shadow ${!n.read ? "border-l-4 border-l-primary" : ""}`}
            >
              <div className={`mt-0.5 ${typeColor[n.type]}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm ${!n.read ? "font-semibold" : "font-medium"}`}>{n.title}</p>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{n.time}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
              </div>
              {!n.read && <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
