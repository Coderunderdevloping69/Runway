import { Trash2 } from 'lucide-react';
import { formatNumber } from '../../utils/formatCurrency';

const ROLES = ['Founder', 'Engineer', 'Designer', 'Marketing', 'Sales', 'Ops'];

export default function TeamPanel({ state }) {
  const { team, setTeam, teamCost } = state;

  const updateMember = (id, field, value) => {
    setTeam(t => t.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const removeMember = (id) => {
    setTeam(t => t.filter(m => m.id !== id));
  };

  const addMember = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setTeam(t => [...t, { id: newId, name: 'New Hire', role: 'Engineer', salary: 50000 }]);
  };

  return (
    <div className="flex flex-col gap-4">
      <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">TEAM</label>
      
      <div className="flex flex-col gap-2">
        {team.map(member => (
          <div key={member.id} className="flex items-center gap-2 group">
            <input
              type="text"
              value={member.name}
              onChange={(e) => updateMember(member.id, 'name', e.target.value)}
              className="w-24 bg-transparent border-none outline-none text-sm font-medium focus:text-[var(--accent)]"
            />
            <select
              value={member.role}
              onChange={(e) => updateMember(member.id, 'role', e.target.value)}
              className="flex-1 bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded px-1 py-1 text-xs outline-none focus:border-[var(--accent)] text-[var(--text-secondary)]"
            >
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <div className="flex items-center gap-1">
              <span className="text-[var(--text-muted)] font-mono text-xs">₹</span>
              <input
                type="number"
                value={member.salary || ''}
                onChange={(e) => updateMember(member.id, 'salary', parseInt(e.target.value) || 0)}
                className="w-20 bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded px-2 py-1 outline-none text-right font-mono text-sm focus:border-[var(--accent)]"
              />
              <button onClick={() => removeMember(member.id)} className="opacity-0 group-hover:opacity-100 p-1 text-[var(--text-muted)] hover:text-[var(--accent-danger)] transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button onClick={addMember} className="text-sm text-[var(--accent)] hover:text-blue-400 text-left mt-2 transition-colors w-max">
        + Add Member
      </button>

      <div className="mt-4 pt-4 border-t border-[var(--bg-border)] flex flex-col items-end">
        <span className="text-[11px] text-[var(--text-secondary)] font-mono mb-1">{team.length} people · ₹{formatNumber(teamCost)}/mo</span>
      </div>
    </div>
  );
}
