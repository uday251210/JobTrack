import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyApplication = {
  company: '',
  role: '',
  location: '',
  date: new Date().toISOString().slice(0, 10),
  salary: '',
  type: 'Full-time',
  status: 'Applied',
  notes: '',
};

export default function ApplicationForm({ application, onSubmit, onClose }) {
  const [values, setValues] = useState(emptyApplication);
  const [error, setError] = useState('');
  const isEditing = Boolean(application);

  useEffect(() => {
    setValues(application ? { ...emptyApplication, ...application } : { ...emptyApplication, date: new Date().toISOString().slice(0, 10) });
  }, [application]);

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!values.company.trim() || !values.role.trim() || !values.date) {
      setError('Please add a company, role, and application date.');
      return;
    }
    onSubmit({ ...values, company: values.company.trim(), role: values.role.trim(), location: values.location.trim(), salary: values.salary.trim(), notes: values.notes.trim() });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="application-modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div><span className="eyebrow">{isEditing ? 'KEEP IT UP TO DATE' : 'A NEW OPPORTUNITY'}</span><h2 id="form-title">{isEditing ? 'Edit application' : 'Add an application'}</h2><p>Keep all the important details in one place.</p></div>
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close form"><X size={19} /></button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <label className="form-field"><span>Company name <i>*</i></span><input autoFocus name="company" required maxLength={100} placeholder="e.g. Acme Inc." value={values.company} onChange={update} /></label>
            <label className="form-field"><span>Job role <i>*</i></span><input name="role" required maxLength={100} placeholder="e.g. Product Designer" value={values.role} onChange={update} /></label>
            <label className="form-field"><span>Location</span><input name="location" maxLength={100} placeholder="City, state or remote" value={values.location} onChange={update} /></label>
            <label className="form-field"><span>Application date <i>*</i></span><input name="date" type="date" required value={values.date} onChange={update} /></label>
            <label className="form-field"><span>Salary package</span><input name="salary" maxLength={80} placeholder="e.g. $80,000 / year" value={values.salary} onChange={update} /></label>
            <label className="form-field"><span>Job type</span><select name="type" value={values.type} onChange={update}><option>Full-time</option><option>Internship</option></select></label>
            <label className="form-field"><span>Application status</span><select name="status" value={values.status} onChange={update}><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label>
            <label className="form-field form-field-wide"><span>Notes</span><textarea name="notes" rows="3" maxLength={1000} placeholder="Add a job description, follow-up reminder, or anything you want to remember..." value={values.notes} onChange={update} /></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-footer"><span><i>*</i> Required fields</span><div><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">{isEditing ? 'Save changes' : 'Save application'}</button></div></div>
        </form>
      </section>
    </div>
  );
}
