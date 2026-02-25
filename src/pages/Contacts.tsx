import { useState } from "react";
import { ArrowLeft, Phone, MessageSquare, Star, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

interface Contact {
  id: string;
  name: string;
  phone: string;
  category: string;
  starred: boolean;
}

const initialContacts: Contact[] = [
  { id: "1", name: "Emergency Contact 1", phone: "8555017044", category: "Family", starred: true },
  { id: "2", name: "Mom", phone: "9876543210", category: "Family", starred: false },
  { id: "3", name: "Best Friend", phone: "9123456789", category: "Friend", starred: false },
];

const Contacts = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newCategory, setNewCategory] = useState("Family");

  const addContact = () => {
    if (!newName || !newPhone) return;
    setContacts([...contacts, { id: Date.now().toString(), name: newName, phone: newPhone, category: newCategory, starred: false }]);
    setNewName(""); setNewPhone(""); setShowAdd(false);
  };

  const toggleStar = (id: string) => setContacts(contacts.map(c => c.id === id ? { ...c, starred: !c.starred } : c));
  const removeContact = (id: string) => setContacts(contacts.filter(c => c.id !== id));

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">Emergency Contacts</h1>
        <p className="text-sm opacity-80">Manage your emergency contacts</p>
      </div>

      <div className="px-4 py-4 flex gap-3">
        <button onClick={() => setShowAdd(true)} className="flex-1 bg-primary text-primary-foreground font-bold py-3 rounded-lg flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" /> ADD CONTACT
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-4 overflow-hidden">
            <div className="bg-card rounded-2xl p-4 shadow-sm space-y-3 mb-4">
              <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Contact name" className="w-full bg-muted rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground" />
              <input value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="Phone number" className="w-full bg-muted rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground" />
              <select value={newCategory} onChange={e => setNewCategory(e.target.value)} className="w-full bg-muted rounded-lg px-4 py-3 text-foreground">
                <option>Family</option><option>Friend</option><option>Other</option>
              </select>
              <div className="flex gap-2">
                <button onClick={addContact} className="flex-1 bg-primary text-primary-foreground font-bold py-3 rounded-lg">Save</button>
                <button onClick={() => setShowAdd(false)} className="flex-1 bg-muted text-foreground font-bold py-3 rounded-lg">Cancel</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-4 space-y-3">
        {contacts.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-card-dark text-card-dark-foreground rounded-2xl p-5">
            <div className="flex justify-between items-start mb-1">
              <div>
                <h3 className="font-display font-bold text-lg">{c.name}</h3>
                <p className="opacity-80">{c.phone}</p>
                <p className="text-sm opacity-60">{c.category}</p>
              </div>
              <button onClick={() => toggleStar(c.id)}>
                <Star className={`w-6 h-6 ${c.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
              </button>
            </div>
            <div className="flex items-center gap-4 mt-3">
              <a href={`tel:${c.phone}`}><Phone className="w-7 h-7 text-info" /></a>
              <a href={`sms:${c.phone}`}><MessageSquare className="w-7 h-7 text-success" /></a>
              <button onClick={() => removeContact(c.id)} className="ml-auto"><Trash2 className="w-5 h-5 text-destructive opacity-70" /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Contacts;
