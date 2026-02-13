import { useState } from "react";
import { motion } from "framer-motion";
import { Users, CheckCircle, Clock, AlertCircle, Search, Plus, X } from "lucide-react";
import { mockEmployees, Employee } from "@/data/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const card = "bg-card rounded-xl border border-border shadow-sm";

const chartData = [
  { name: "Week 1", completed: 4, inProgress: 6, pending: 2 },
  { name: "Week 2", completed: 7, inProgress: 4, pending: 3 },
  { name: "Week 3", completed: 10, inProgress: 3, pending: 1 },
  { name: "Week 4", completed: 12, inProgress: 2, pending: 0 },
];

interface AssignedTask {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  category: string;
}

export default function HRDashboard() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showModal, setShowModal] = useState(false);
  const [employees] = useState<Employee[]>(mockEmployees);
  const [assignedTasks, setAssignedTasks] = useState<AssignedTask[]>([]);

  // Modal form state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskAssignee, setTaskAssignee] = useState(mockEmployees[0].name);
  const [taskDueDate, setTaskDueDate] = useState("");
  const [taskCategory, setTaskCategory] = useState("Documentation");

  const completed = employees.filter((e) => e.status === "completed").length;
  const inProgress = employees.filter((e) => e.status === "in-progress").length;
  const pending = employees.filter((e) => e.status === "pending").length;

  const filteredEmployees = employees.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.department.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === "all" || e.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: "Total Employees", value: employees.length, icon: Users, color: "text-primary" },
    { label: "Completed", value: completed, icon: CheckCircle, color: "text-success" },
    { label: "In Progress", value: inProgress, icon: Clock, color: "text-warning" },
    { label: "Pending", value: pending, icon: AlertCircle, color: "text-destructive" },
  ];

  const handleCreateTask = () => {
    if (!taskTitle.trim()) return;
    const newTask: AssignedTask = {
      id: Date.now().toString(),
      title: taskTitle,
      assignee: taskAssignee,
      dueDate: taskDueDate,
      category: taskCategory,
    };
    setAssignedTasks((prev) => [newTask, ...prev]);
    setTaskTitle("");
    setTaskDueDate("");
    setShowModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">HR Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage employee onboarding progress.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> Create Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`${card} p-5`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Assigned Tasks */}
      {assignedTasks.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Recently Created Tasks</h2>
          <div className="space-y-2">
            {assignedTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="text-sm font-medium">{task.title}</p>
                  <p className="text-xs text-muted-foreground">Assigned to: {task.assignee} · {task.category}</p>
                </div>
                <span className="text-xs text-muted-foreground">{task.dueDate || "No date"}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Employee Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`${card} p-6`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <h2 className="font-semibold">Employee List</h2>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-full sm:w-48 pl-9 pr-3 py-2 rounded-lg bg-secondary border-0 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 rounded-lg bg-secondary border-0 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Name</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground hidden md:table-cell">Department</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground hidden lg:table-cell">Join Date</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Progress</th>
                <th className="text-left py-3 px-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="py-3 px-3">
                    <div>
                      <p className="font-medium">{emp.name}</p>
                      <p className="text-xs text-muted-foreground">{emp.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-3 hidden md:table-cell text-muted-foreground">{emp.department}</td>
                  <td className="py-3 px-3 hidden lg:table-cell text-muted-foreground">{emp.joinDate}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <Progress value={emp.progress} className="h-1.5 w-20" />
                      <span className="text-xs text-muted-foreground">{emp.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-3"><StatusBadge status={emp.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Analytics */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className={`${card} p-6`}>
        <h2 className="font-semibold mb-4">Onboarding Analytics</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="completed" fill="hsl(152, 60%, 42%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="inProgress" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-foreground/30 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`${card} p-6 w-full max-w-md`} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Create Onboarding Task</h2>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-secondary"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium block mb-1">Task Title</label>
                <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Enter task title" />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Assign To</label>
                <select value={taskAssignee} onChange={(e) => setTaskAssignee(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  {mockEmployees.map((e) => <option key={e.id} value={e.name}>{e.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Due Date</label>
                <input type="date" value={taskDueDate} onChange={(e) => setTaskDueDate(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Category</label>
                <select value={taskCategory} onChange={(e) => setTaskCategory(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Documentation</option>
                  <option>Training</option>
                  <option>IT Setup</option>
                  <option>Meetings</option>
                  <option>HR</option>
                </select>
              </div>
              <button onClick={handleCreateTask} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity mt-2">
                Create Task
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
