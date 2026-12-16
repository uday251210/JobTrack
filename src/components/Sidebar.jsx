import { BriefcaseBusiness, CalendarDays, LayoutDashboard, Plus, X } from 'lucide-react';

const navigation = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'applications', label: 'Applications', icon: BriefcaseBusiness },
  { id: 'interviews', label: 'Interviews', icon: CalendarDays },
];

export default function Sidebar({ activeView, onNavigate, onAdd, isOpen, onClose, interviewCount }) {
  return (
    <>
      {isOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><BriefcaseBusiness size={19} strokeWidth={2.2} /></div>
          <span>jobtrack<span className="brand-period">.</span></span>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="nav-caption">WORKSPACE</div>
        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-link ${activeView === id ? 'nav-link-active' : ''}`}
              onClick={() => { onNavigate(id); onClose(); }}
            >
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
              {id === 'interviews' && interviewCount > 0 && <span className="nav-count">{interviewCount}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-tip">
          <div className="tip-icon"><BriefcaseBusiness size={16} /></div>
          <p>Every application is a step forward.</p>
          <span>Keep showing up. You’ve got this.</span>
        </div>
        <button className="sidebar-add" onClick={onAdd}><Plus size={17} /> Add application</button>
        <div className="sidebar-footer"><span className="avatar">JD</span><div><strong>Job seeker</strong><small>Making moves</small></div></div>
      </aside>
    </>
  );
}
