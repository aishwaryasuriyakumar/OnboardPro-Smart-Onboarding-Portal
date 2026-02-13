import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Send, MessageSquare, CheckCircle2, Plus } from "lucide-react";
import { mockEmployees } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Progress } from "@/components/ui/progress";

const card = "bg-card rounded-xl border border-border shadow-sm";

interface ManagerTask {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
}

export default function ManagerDashboard() {
  const [feedback, setFeedback] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(mockEmployees[0].id);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskAssignee, setTaskAssignee] = useState(mockEmployees[0].name);
  const [taskDueDate, setTaskDueDate] = useState("");
  const [assignedTasks, setAssignedTasks] = useState<ManagerTask[]>([]);
  const [taskSuccess, setTaskSuccess] = useState(false);

  const teamEmployees = mockEmployees.filter((e) => ["Engineering", "Design"].includes(e.department));
  const teamProgress = Math.round(teamEmployees.reduce((sum, e) => sum + e.progress, 0) / teamEmployees.length);

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) return;
    setFeedbackSent(true);
    setFeedback("");
    setTimeout(() => setFeedbackSent(false), 3000);
  };

  const handleAssignTask = () => {
    if (!taskTitle.trim()) return;
    setAssignedTasks((prev) => [
      { id: Date.now().toString(), title: taskTitle, assignee: taskAssignee, dueDate: taskDueDate },
      ...prev,
    ]);
    setTaskTitle("");
    setTaskDueDate("");
    setTaskSuccess(true);
    setTimeout(() => setTaskSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold">Manager Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Track your team's onboarding progress.</p>
      </div>

      {/* Team Summary */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`${card} p-6`}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold flex items-center gap-2"><Users className="w-4 h-4" /> Team Onboarding Summary</h2>
          <span className="text-sm font-medium text-primary">{teamProgress}% avg</span>
        </div>
        <Progress value={teamProgress} className="h-2.5 mb-2" />
        <p className="text-xs text-muted-foreground">{teamEmployees.length} team members</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assigned Employees */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Assigned Employees</h2>
          <div className="space-y-3">
            {teamEmployees.map((emp) => (
              <div key={emp.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                    {emp.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{emp.name}</p>
                    <p className="text-xs text-muted-foreground">{emp.position}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={emp.progress} className="h-1.5 w-16" />
                  <StatusBadge status={emp.status} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Task Assignment */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Assign Training Task</h2>
          {taskSuccess && (
            <div className="mb-3 p-3 rounded-lg bg-success/10 text-success text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Task assigned successfully!
            </div>
          )}
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium block mb-1">Employee</label>
              <select value={taskAssignee} onChange={(e) => setTaskAssignee(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                {teamEmployees.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Task</label>
              <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Task description" />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Due Date</label>
              <input type="date" value={taskDueDate} onChange={(e) => setTaskDueDate(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <button onClick={handleAssignTask} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Assign Task
            </button>
          </div>

          {assignedTasks.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Assigned Tasks:</p>
              {assignedTasks.map((t) => (
                <div key={t.id} className="p-2 rounded-lg bg-secondary/50 text-sm">
                  <span className="font-medium">{t.title}</span>
                  <span className="text-muted-foreground"> → {t.assignee}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Feedback */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`${card} p-6`}>
        <h2 className="font-semibold mb-4 flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Submit Feedback</h2>
        {feedbackSent && (
          <div className="mb-3 p-3 rounded-lg bg-success/10 text-success text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Feedback submitted successfully!
          </div>
        )}
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium block mb-1">Employee</label>
            <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              {teamEmployees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Feedback</label>
            <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Write your feedback..." />
          </div>
          <button onClick={handleSubmitFeedback} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            <Send className="w-4 h-4" /> Submit Feedback
          </button>
        </div>
      </motion.div>
    </div>
  );
}
