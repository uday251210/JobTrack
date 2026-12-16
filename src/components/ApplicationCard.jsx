import { Building2, CalendarDays, MapPin, MoreHorizontal } from 'lucide-react';

export function StatusBadge({ status }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}><span />{status}</span>;
}

export default function ApplicationCard({ application, onEdit, onDelete }) {
  const initials = application.company.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const colors = ['lavender', 'mint', 'peach', 'blue', 'pink'];
  const color = colors[application.company.charCodeAt(0) % colors.length];

  return (
    <article className="application-row">
      <div className={`company-avatar avatar-${color}`}>{initials}</div>
      <div className="application-company">
        <strong>{application.company}</strong>
        <span><MapPin size={13} />{application.location || 'Location not specified'}</span>
      </div>
      <div className="application-role">
        <strong>{application.role}</strong>
        <span>{application.type}</span>
      </div>
      <div className="application-date"><CalendarDays size={14} />{new Date(`${application.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
      <StatusBadge status={application.status} />
      <div className="row-actions">
        <button className="icon-button" aria-label={`Edit ${application.company} application`} onClick={() => onEdit(application)}><MoreHorizontal size={19} /></button>
        <div className="action-menu">
          <button onClick={() => onEdit(application)}>Edit application</button>
          <button className="delete-action" onClick={() => onDelete(application)}>Delete application</button>
        </div>
      </div>
    </article>
  );
}
