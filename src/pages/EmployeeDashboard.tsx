import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, Upload, CalendarDays, Bell, FileText } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockTasks, mockNotifications, OnboardingTask } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Progress } from "@/components/ui/progress";

const statusIcon = {
  completed: <CheckCircle2 className="w-4 h-4 text-success" />,
  "in-progress": <Clock className="w-4 h-4 text-warning" />,
  pending: <Circle className="w-4 h-4 text-destructive" />,
};

const nextStatus: Record<OnboardingTask["status"], OnboardingTask["status"]> = {
  pending: "in-progress",
  "in-progress": "completed",
  completed: "pending",
};

const card = "bg-card rounded-xl border border-border shadow-sm";

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(mockTasks);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const progress = Math.round((completedCount / tasks.length) * 100);

  const cycleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: nextStatus[t.status] } : t))
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setUploadedFiles((prev) => [...prev, ...Array.from(files).map((f) => f.name)]);
    }
    e.target.value = "";
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0]} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your onboarding progress overview.</p>
      </motion.div>

      {/* Progress */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`${card} p-6`}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Onboarding Progress</h2>
          <span className="text-sm font-medium text-primary">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2.5" />
        <p className="text-xs text-muted-foreground mt-2">{completedCount} of {tasks.length} tasks completed</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Checklist */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={`${card} p-6 lg:col-span-2`}>
          <h2 className="font-semibold mb-4">Onboarding Checklist</h2>
          <p className="text-xs text-muted-foreground mb-3">Click a task to cycle its status: Pending → In Progress → Completed</p>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => cycleStatus(task.id)}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {statusIcon[task.status]}
                  <div>
                    <p className="text-sm font-medium">{task.title}</p>
                    <p className="text-xs text-muted-foreground">Due: {task.dueDate}</p>
                  </div>
                </div>
                <StatusBadge status={task.status} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Upload */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`${card} p-6`}>
            <h2 className="font-semibold mb-4">Document Upload</h2>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" multiple />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
            >
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
              <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB</p>
            </div>
            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadedFiles.map((name, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 text-sm">
                    <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="truncate">{name}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Deadlines */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className={`${card} p-6`}>
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <CalendarDays className="w-4 h-4" /> Upcoming Deadlines
            </h2>
            <div className="space-y-3">
              {tasks.filter((t) => t.status !== "completed").slice(0, 3).map((task) => (
                <div key={task.id} className="flex justify-between text-sm">
                  <span className="text-foreground truncate mr-2">{task.title}</span>
                  <span className="text-muted-foreground whitespace-nowrap text-xs">{task.dueDate}</span>
                </div>
              ))}
              {tasks.filter((t) => t.status !== "completed").length === 0 && (
                <p className="text-sm text-muted-foreground">All tasks completed! 🎉</p>
              )}
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className={`${card} p-6`}>
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4" /> Recent Notifications
            </h2>
            <div className="space-y-3">
              {mockNotifications.slice(0, 3).map((n) => (
                <div key={n.id} className={`text-sm p-2 rounded-lg ${!n.read ? "bg-primary/5" : ""}`}>
                  <p className="font-medium text-xs">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{n.time}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
