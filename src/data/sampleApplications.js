const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

export const sampleApplications = [
  {
    id: 'sample-1',
    company: 'Linear',
    role: 'Product Designer',
    location: 'Remote',
    date: daysAgo(1),
    salary: '$85,000 – $105,000',
    type: 'Full-time',
    status: 'Interview',
    notes: 'First-round conversation with the design team.',
  },
  {
    id: 'sample-2',
    company: 'Notion',
    role: 'Frontend Engineer',
    location: 'San Francisco, CA',
    date: daysAgo(3),
    salary: '$110,000 – $140,000',
    type: 'Full-time',
    status: 'Applied',
    notes: 'Reached out to an alum on the engineering team.',
  },
  {
    id: 'sample-3',
    company: 'Figma',
    role: 'Product Design Intern',
    location: 'New York, NY',
    date: daysAgo(5),
    salary: '$42 / hour',
    type: 'Internship',
    status: 'Selected',
    notes: 'Offer received — reviewing the details.',
  },
  {
    id: 'sample-4',
    company: 'Vercel',
    role: 'Junior Software Engineer',
    location: 'Remote',
    date: daysAgo(8),
    salary: '$95,000 – $120,000',
    type: 'Full-time',
    status: 'Applied',
    notes: '',
  },
  {
    id: 'sample-5',
    company: 'Stripe',
    role: 'Software Engineer Intern',
    location: 'Seattle, WA',
    date: daysAgo(12),
    salary: '$48 / hour',
    type: 'Internship',
    status: 'Rejected',
    notes: 'Keep an eye out for new grad roles.',
  },
];
