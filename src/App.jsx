import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, CircleCheck, CircleX,
  Clock3, Menu, Plus, Send, Sparkles, TrendingUp,
} from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import StatCard from './components/StatCard.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterDropdown from './components/FilterDropdown.jsx';
import ApplicationList from './components/ApplicationList.jsx';
import ApplicationForm from './components/ApplicationForm.jsx';
import { sampleApplications } from './data/sampleApplications.js';
import './App.css';

const STORAGE_KEY = 'jobtrack-applications-v1';

const greetings = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const todayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());

function readApplications() {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === null) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleApplications));
    return sampleApplications;
  }
  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error('Saved applications have an unexpected format.');
    return parsed.filter((item) => item && typeof item === 'object');
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleApplications));
    return sampleApplications;
  }
}

function Dashboard({ applications, onEdit, onDelete, onAdd, onViewAll }) {
  const counts = {
    total: applications.length,
    applied: applications.filter((item) => item.status === 'Applied').length,
    interview: applications.filter((item) => item.status === 'Interview').length,
    selected: applications.filter((item) => item.status === 'Selected').length,
    rejected: applications.filter((item) => item.status === 'Rejected').length,
  };
  const recent = [...applications].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const activityPercent = counts.total ? Math.round((counts.interview / counts.total) * 100) : 0;

  return (
    <div className="dashboard-content">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow"><Sparkles size={13} /> YOUR CAREER, IN PROGRESS</span>
          <h2>{greetings()}, Job seeker <span className="wave">✦</span></h2>
          <p>Small steps add up. Here’s where your job search stands today.</p>
        </div>
        <div className="welcome-date"><CalendarDays size={16} />{todayLabel}</div>
        <div className="welcome-decoration decoration-one" /><div className="welcome-decoration decoration-two" />
      </section>

      <section className="stats-grid" aria-label="Application statistics">
        <StatCard label="Total applications" value={counts.total} detail="Across your search" icon={BriefcaseBusiness} tone="violet" />
        <StatCard label="Applied" value={counts.applied} detail="Waiting to hear back" icon={Send} tone="blue" />
        <StatCard label="Interviews scheduled" value={counts.interview} detail="Time to shine" icon={CalendarDays} tone="amber" />
        <StatCard label="Selected" value={counts.selected} detail="Offers received" icon={CircleCheck} tone="green" />
        <StatCard label="Rejected" value={counts.rejected} detail="Keep moving forward" icon={CircleX} tone="rose" />
      </section>

      <section className="content-grid">
        <div className="panel recent-panel">
          <div className="panel-heading">
            <div><span className="eyebrow">YOUR PIPELINE</span><h3>Recent applications</h3></div>
            <button className="text-button" onClick={onViewAll}>View all <ArrowUpRight size={15} /></button>
          </div>
          <div className="list-heading"><span>COMPANY & ROLE</span><span>POSITION</span><span>APPLIED ON</span><span>STATUS</span><span /></div>
          <ApplicationList applications={recent} onEdit={onEdit} onDelete={onDelete} onAdd={onAdd} compact />
        </div>
        <aside className="panel progress-panel">
          <div className="panel-heading"><div><span className="eyebrow">A LITTLE MOMENTUM</span><h3>Your progress</h3></div><div className="progress-icon"><TrendingUp size={17} /></div></div>
          <div className="progress-number">{counts.total}<span> applications tracked</span></div>
          <div className="progress-track"><span style={{ width: `${activityPercent}%` }} /></div>
          <div className="progress-legend"><span>Interview rate</span><strong>{activityPercent}%</strong></div>
          <div className="progress-divider" />
          <div className="mini-stat"><span className="mini-stat-icon mini-amber"><Clock3 size={15} /></span><span>In interview stage</span><strong>{counts.interview}</strong></div>
          <div className="mini-stat"><span className="mini-stat-icon mini-green"><Check size={15} /></span><span>Offers received</span><strong>{counts.selected}</strong></div>
          <div className="encouragement"><span>✦</span> You’re building momentum. Keep going!</div>
        </aside>
      </section>
      <section className="bottom-note"><div className="note-icon"><Sparkles size={16} /></div><div><strong>Your next opportunity is out there.</strong><span>Keep your tracker updated and celebrate every step forward.</span></div><button className="button button-secondary" onClick={onAdd}><Plus size={16} /> Add application</button></section>
    </div>
  );
}

function ApplicationPage({ applications, onEdit, onDelete, onAdd, heading, subtitle, interviewsOnly = false }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(interviewsOnly ? 'Interview' : 'all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setStatus(interviewsOnly ? 'Interview' : 'all');
    setSearch('');
  }, [interviewsOnly]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return applications
      .filter((item) => !interviewsOnly || item.status === 'Interview')
      .filter((item) => status === 'all' || item.status === status)
      .filter((item) => !query || `${item.company} ${item.role}`.toLowerCase().includes(query))
      .sort((a, b) => sort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  }, [applications, interviewsOnly, search, sort, status]);

  return (
    <section className="panel full-list-panel">
      <div className="panel-heading list-page-heading"><div><span className="eyebrow">{interviewsOnly ? 'UP NEXT' : 'YOUR JOB SEARCH'}</span><h3>{heading}</h3><p>{subtitle}</p></div><span className="result-count">{filtered.length} {filtered.length === 1 ? 'result' : 'results'}</span></div>
      <div className="list-controls">
        <SearchBar value={search} onChange={setSearch} />
        {!interviewsOnly && <FilterDropdown label="Filter by application status" value={status} onChange={setStatus} options={[{ value: 'all', label: 'All statuses' }, ...['Applied', 'Interview', 'Selected', 'Rejected'].map((value) => ({ value, label: value }))]} />}
        <FilterDropdown label="Sort applications by date" value={sort} onChange={setSort} options={[{ value: 'newest', label: 'Newest first' }, { value: 'oldest', label: 'Oldest first' }]} />
      </div>
      <div className="list-heading"><span>COMPANY & ROLE</span><span>POSITION</span><span>APPLIED ON</span><span>STATUS</span><span /></div>
      <ApplicationList applications={filtered} onEdit={onEdit} onDelete={onDelete} onAdd={onAdd} />
    </section>
  );
}

export default function App() {
  const [applications, setApplications] = useState([]);
  const [activeView, setActiveView] = useState('overview');
  const [formApplication, setFormApplication] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [notice, setNotice] = useState('');
  const interviewCount = applications.filter((item) => item.status === 'Interview').length;

  useEffect(() => {
    try {
      setApplications(readApplications());
      setStorageReady(true);
    } catch (error) {
      setStorageError(`Could not load saved applications: ${error.message}`);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
      setStorageError('');
    } catch (error) {
      setStorageError(`Could not save your changes to this browser: ${error.message}`);
    }
  }, [applications, storageReady]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 3200);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function openNewForm() {
    setFormApplication(null);
    setFormOpen(true);
  }

  function saveApplication(values) {
    if (formApplication) {
      setApplications((current) => current.map((item) => item.id === formApplication.id ? { ...values, id: item.id } : item));
      setNotice('Application updated');
    } else {
      const id = typeof window.crypto?.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `application-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setApplications((current) => [{ ...values, id }, ...current]);
      setNotice('Application added');
    }
    setFormOpen(false);
    setFormApplication(null);
  }

  function editApplication(application) {
    setFormApplication(application);
    setFormOpen(true);
  }

  function deleteApplication(application) {
    if (!window.confirm(`Delete your ${application.role} application at ${application.company}?`)) return;
    setApplications((current) => current.filter((item) => item.id !== application.id));
    setNotice('Application deleted');
  }

  const pageInfo = {
    overview: ['Overview', 'A snapshot of your job search, all in one place.'],
    applications: ['All applications', 'Every opportunity you’re working toward.'],
    interviews: ['Interviews', 'Get ready for the conversations ahead.'],
  }[activeView];

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onNavigate={setActiveView} onAdd={openNewForm} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} interviewCount={interviewCount} />
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="breadcrumbs"><span>Workspace</span><span className="breadcrumb-divider">/</span><strong>{pageInfo[0]}</strong></div>
          <div className="topbar-right"><span className="today-label">{todayLabel}</span><span className="topbar-divider" /><div className="profile-avatar">JD</div></div>
        </header>
        <div className="page-content">
          <div className="page-heading"><div><span className="eyebrow">{activeView === 'overview' ? 'MONDAY MOTIVATION' : 'YOUR CAREER SPACE'}</span><h1>{pageInfo[0]}<span className="heading-period">.</span></h1><p>{pageInfo[1]}</p></div><button className="button button-primary add-top-button" onClick={openNewForm}><Plus size={17} /> Add application</button></div>

          {!storageReady && storageError && <div className="storage-alert" role="alert">{storageError} Refresh the page after checking browser storage permissions.</div>}
          {storageReady && storageError && <div className="storage-alert" role="alert">{storageError}</div>}

          {activeView === 'overview' && <Dashboard applications={applications} onEdit={editApplication} onDelete={deleteApplication} onAdd={openNewForm} onViewAll={() => setActiveView('applications')} />}
          {activeView === 'applications' && <ApplicationPage key="all-applications" applications={applications} onEdit={editApplication} onDelete={deleteApplication} onAdd={openNewForm} heading="All applications" subtitle="Search, sort, and check in on every role you’ve applied for." />}
          {activeView === 'interviews' && <ApplicationPage key="interviews" applications={applications} onEdit={editApplication} onDelete={deleteApplication} onAdd={openNewForm} heading="Interview pipeline" subtitle="Your next conversations are a chance to shine." interviewsOnly />}
          <footer className="page-footer"><span>Made for the next chapter of your career <span className="footer-sparkle">✦</span></span><span>JobTrack <span className="footer-year">· 2026</span></span></footer>
        </div>
      </main>
      {formOpen && <ApplicationForm application={formApplication} onSubmit={saveApplication} onClose={() => { setFormOpen(false); setFormApplication(null); }} />}
      {notice && <div className="toast" role="status"><span><Check size={15} /></span>{notice}</div>}
    </div>
  );
}
