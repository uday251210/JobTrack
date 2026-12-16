import { BriefcaseBusiness, Plus } from 'lucide-react';
import ApplicationCard from './ApplicationCard.jsx';

export default function ApplicationList({ applications, onEdit, onDelete, onAdd, compact = false }) {
  return (
    <div className={`application-list ${compact ? 'application-list-compact' : ''}`}>
      {applications.length > 0 ? applications.map((application) => (
        <ApplicationCard key={application.id} application={application} onEdit={onEdit} onDelete={onDelete} />
      )) : (
        <div className="empty-state">
          <div className="empty-icon"><BriefcaseBusiness size={22} /></div>
          <strong>No applications found</strong>
          <p>Try adjusting your search or add your first application.</p>
          <button className="button button-secondary" onClick={onAdd}><Plus size={16} /> Add application</button>
        </div>
      )}
    </div>
  );
}
