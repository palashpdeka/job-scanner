import JobCard from './../jsx/JobCard';

const jobs = [
  {
    jobRole: 'Frontend Developer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/frontend-developer'
  },
  {
    jobRole: 'Backend Developer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/backend-developer'
  },
  {
    jobRole: 'UI Designer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/ui-designer'
  },
  {
    jobRole: 'Data Analyst',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/data-analyst'
  },
  {
    jobRole: 'DevOps Engineer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/devops-engineer'
  },
  {
    jobRole: 'Project Manager',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/project-manager'
  },
  {
    jobRole: 'Frontend Developer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/frontend-developer'
  },
  {
    jobRole: 'Backend Developer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/backend-developer'
  },
  {
    jobRole: 'UI Designer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/ui-designer'
  },
  {
    jobRole: 'Data Analyst',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/data-analyst'
  },
  {
    jobRole: 'DevOps Engineer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/devops-engineer'
  },
  {
    jobRole: 'Project Manager',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobLink: 'https://example.com/job/project-manager'
  }
];

function JobCardPreview() {
  return jobs.map((job, index) => (
    <JobCard
      key={index}
      jobRole={job.jobRole}
      companyName={job.companyName}
      companyLogo={job.companyLogo}
      jobLink={job.jobLink}
    />
  ));
}

export default JobCardPreview;

