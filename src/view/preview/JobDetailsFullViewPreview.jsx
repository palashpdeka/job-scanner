import React from 'react';
import JobDetailsFullView from './../jsx/JobDetailsFullView';

// Sample jobs for preview
const jobs = [
  {
    jobId: '001',
    jobRole: 'Frontend Developer',
    companyName: 'Techify Labs',
    companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    jobDescription: 'Develop user interfaces and implement UI components using React.js. Collaborate with designers and backend engineers to create seamless applications.',
    location: 'Bangalore, India',
    experienceLevel: '2-4 years',
    salaryRange: '₹6,00,000 - ₹12,00,000',
    applyLink: 'https://example.com/job/frontend-developer'
  }
];

function JobDetailsFullViewPreview() {
  return (
    <div className="job-preview-container">
      {jobs.map((job) => (
        <JobDetailsFullView
          key={job.jobId}
          jobId={job.jobId}
          jobRole={job.jobRole}
          companyName={job.companyName}
          companyLogo={job.companyLogo}
          jobDescription={job.jobDescription}
          location={job.location}
          experienceLevel={job.experienceLevel}
          salaryRange={job.salaryRange}
          applyLink={job.applyLink}
        />
      ))}
    </div>
  );
}

export default JobDetailsFullViewPreview;
