import { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Laptop, Mail, AppWindow, CheckCircle2, Clock } from "lucide-react";
import { mockAssets } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";

const card = "bg-card rounded-xl border border-border shadow-sm";

const typeIcon: Record<string, React.ElementType> = {
  Laptop: Laptop,
  "Email ID": Mail,
  "Software Access": AppWindow,
};

export default function ITDashboard() {
  const [assets, setAssets] = useState(mockAssets);
  const [checklist, setChecklist] = useState([
    { id: '1', item: 'Active Directory account created', done: true },
    { id: '2', item: 'Email account provisioned', done: true },
    { id: '3', item: 'VPN access configured', done: false },
    { id: '4', item: 'Security training completed', done: false },
    { id: '5', item: 'Hardware assigned', done: true },
    { id: '6', item: 'Software licenses activated', done: false },
  ]);

  const toggleStatus = (id: string) => {
    setAssets((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === "assigned" ? "pending" as const : "assigned" as const } : a
      )
    );
  };

  const toggleChecklist = (id: string) => {
    setChecklist((prev) => prev.map((c) => (c.id === id ? { ...c, done: !c.done } : c)));
  };

  const assigned = assets.filter((a) => a.status === "assigned").length;
  const pending = assets.filter((a) => a.status === "pending").length;

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold">IT / Admin Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage asset assignments and system access.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: "Total Assets", value: assets.length, icon: Monitor, color: "text-primary" },
          { label: "Assigned", value: assigned, icon: CheckCircle2, color: "text-success" },
          { label: "Pending", value: pending, icon: Clock, color: "text-warning" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`${card} p-5`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Asset Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={`${card} p-6`}>
        <h2 className="font-semibold mb-4">Asset Assignments</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Employee</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Asset</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground hidden sm:table-cell">Type</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => {
                const Icon = typeIcon[asset.type] || Monitor;
                return (
                  <tr key={asset.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-3 font-medium">{asset.employee}</td>
                    <td className="py-3 px-3 text-muted-foreground">{asset.asset}</td>
                    <td className="py-3 px-3 hidden sm:table-cell">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Icon className="w-4 h-4" /> {asset.type}
                      </div>
                    </td>
                    <td className="py-3 px-3"><StatusBadge status={asset.status} /></td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => toggleStatus(asset.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          asset.status === "assigned"
                            ? "bg-warning/10 text-warning hover:bg-warning/20"
                            : "bg-success/10 text-success hover:bg-success/20"
                        }`}
                      >
                        {asset.status === "assigned" ? "Mark Pending" : "Mark Assigned"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* System Checklist */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`${card} p-6`}>
        <h2 className="font-semibold mb-4">System Access Checklist</h2>
        <p className="text-xs text-muted-foreground mb-3">Click to toggle status</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {checklist.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleChecklist(item.id)}
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors"
            >
              {item.done ? (
                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
              ) : (
                <Clock className="w-5 h-5 text-warning flex-shrink-0" />
              )}
              <span className={`text-sm ${item.done ? "" : "text-muted-foreground"}`}>{item.item}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
