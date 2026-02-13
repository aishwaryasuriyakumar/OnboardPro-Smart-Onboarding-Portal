import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Building, Calendar, Briefcase, FileText, Edit2, Save, X, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const card = "bg-card rounded-xl border border-border shadow-sm";

const documents = [
  { name: "ID Card.pdf", date: "2026-02-02", size: "1.2 MB" },
  { name: "Tax Form W-4.pdf", date: "2026-02-03", size: "856 KB" },
  { name: "Direct Deposit Form.pdf", date: "2026-02-04", size: "420 KB" },
];

const timeline = [
  { date: "Feb 13", event: "Security training started", type: "info" as const },
  { date: "Feb 10", event: "Company policy review assigned", type: "info" as const },
  { date: "Feb 6", event: "Documents uploaded and verified", type: "success" as const },
  { date: "Feb 3", event: "Personal information completed", type: "success" as const },
  { date: "Feb 1", event: "Onboarding started", type: "info" as const },
];

export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "+1 (555) 123-4567",
    department: user?.department || "",
    position: user?.position || "",
  });
  const [displayData, setDisplayData] = useState({ ...formData });

  const handleSave = () => {
    setDisplayData({ ...formData });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCancel = () => {
    setFormData({ ...displayData });
    setEditing(false);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Profile</h1>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors"
          >
            <Edit2 className="w-4 h-4" /> Edit Profile
          </button>
        )}
      </div>

      {saved && (
        <div className="p-3 rounded-lg bg-success/10 text-success text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Profile saved successfully!
        </div>
      )}

      {/* Profile Card */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`${card} p-6`}>
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold flex-shrink-0">
            {displayData.name.split(" ").map((n) => n[0]).join("").slice(0, 2) || "U"}
          </div>
          <div className="flex-1 w-full">
            {editing ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", key: "name" as const, icon: User },
                  { label: "Email", key: "email" as const, icon: Mail },
                  { label: "Phone", key: "phone" as const, icon: Phone },
                  { label: "Department", key: "department" as const, icon: Building },
                  { label: "Position", key: "position" as const, icon: Briefcase },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="text-sm font-medium block mb-1">{field.label}</label>
                    <input
                      value={formData[field.key]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2 flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="text-xl font-semibold">{displayData.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {[
                    { icon: Mail, value: displayData.email },
                    { icon: Phone, value: displayData.phone },
                    { icon: Building, value: displayData.department },
                    { icon: Briefcase, value: displayData.position },
                    { icon: Calendar, value: `Joined ${user?.joinDate}` },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-muted-foreground">
                      <item.icon className="w-4 h-4" />
                      <span>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Documents */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`${card} p-6`}>
          <h2 className="font-semibold mb-4 flex items-center gap-2"><FileText className="w-4 h-4" /> Uploaded Documents</h2>
          <div className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.size}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{doc.date}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={`${card} p-6`}>
          <h2 className="font-semibold mb-4">Activity Timeline</h2>
          <div className="space-y-4">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${item.type === "success" ? "bg-success" : "bg-primary"}`} />
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium">{item.event}</p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
