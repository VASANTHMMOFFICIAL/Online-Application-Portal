export const kpis = [
  { label: 'Total Applications', value: 1284, delta: '+8.2%', tone: 'primary' },
  { label: 'Approved', value: 812, delta: '+4.1%', tone: 'success' },
  { label: 'Pending', value: 341, delta: '-2.4%', tone: 'warning' },
  { label: 'Rejected', value: 131, delta: '+1.0%', tone: 'danger' },
];

export const monthlyTrend = [
  { month: 'Feb', applications: 142, approved: 96 },
  { month: 'Mar', applications: 168, approved: 110 },
  { month: 'Apr', applications: 190, approved: 128 },
  { month: 'May', applications: 205, approved: 140 },
  { month: 'Jun', applications: 238, approved: 168 },
  { month: 'Jul', applications: 261, approved: 178 },
];

export const categoryBreakdown = [
  { name: 'Scholarship', value: 38 },
  { name: 'Admission', value: 27 },
  { name: 'Certificate', value: 20 },
  { name: 'License', value: 15 },
];

export const applications = [
  { id: 'APP-24091', name: 'Ishita Verma', category: 'Scholarship', date: '2026-07-18', status: 'Approved' },
  { id: 'APP-24092', name: 'Rohan Mehta', category: 'Admission', date: '2026-07-19', status: 'Pending' },
  { id: 'APP-24093', name: 'Sanya Kapoor', category: 'Certificate', date: '2026-07-19', status: 'Submitted' },
  { id: 'APP-24094', name: 'Vikram Rao', category: 'License', date: '2026-07-20', status: 'Rejected' },
  { id: 'APP-24095', name: 'Ananya Iyer', category: 'Scholarship', date: '2026-07-21', status: 'Approved' },
  { id: 'APP-24096', name: 'Kabir Singh', category: 'Admission', date: '2026-07-22', status: 'Pending' },
  { id: 'APP-24097', name: 'Meera Nair', category: 'Certificate', date: '2026-07-23', status: 'Submitted' },
  { id: 'APP-24098', name: 'Arjun Das', category: 'License', date: '2026-07-24', status: 'Approved' },
];

export const notifications = [
  { id: 1, title: 'Application APP-24091 approved', time: '2h ago', read: false },
  { id: 2, title: 'New document requested for APP-24093', time: '5h ago', read: false },
  { id: 3, title: 'Reminder: certificate upload pending', time: '1d ago', read: true },
  { id: 4, title: 'Portal maintenance scheduled Sunday 2 AM', time: '2d ago', read: true },
];

export const faqs = [
  { q: 'How long does application review take?', a: 'Most applications are reviewed within 5–7 business days. You can track live status from My Applications.' },
  { q: 'Can I edit my application after submission?', a: 'You can edit personal details before final submission. After submission, contact support to request a correction.' },
  { q: 'What file formats are accepted for certificates?', a: 'PDF, JPG and PNG files up to 5 MB each are accepted for all document uploads.' },
  { q: 'How do I reset my password?', a: 'Use the Forgot Password link on the login page — a reset code will be sent to your registered email.' },
];
