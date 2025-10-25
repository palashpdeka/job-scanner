import React from 'react';
import './../css/JobDetailsFullView.css';

function JobDetailsFullView({
  jobRole,
  companyName,
  companyLogo,
  jobId,
  jobDescription,
  location,
  experienceLevel,
  salaryRange,
  applyLink
}) {
  return (
    <div className="job-details-full-screen">
      <header className="job-header">
        <img src={companyLogo} alt={`${companyName} logo`} className="company-logo-large" />
        <div className="company-info">
          <h1 className="job-role">{jobRole}</h1>
          <h2 className="company-name">{companyName}</h2>
          <p className="job-id"><strong>Job ID:</strong> {jobId}</p>
        </div>
      </header>

      <section className="job-body">
        <h3>Description</h3>
        <p className="job-description">{jobDescription}</p>

        <div className="job-details">
          <p><strong>Location:</strong> {location}</p>
          <p><strong>Experience Level:</strong> {experienceLevel}</p>
          <p><strong>Salary Range:</strong> {salaryRange}</p>
        </div>
      </section>

      <footer className="job-footer">
        <a
          href={applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="apply-link"
        >
          Apply Here
        </a>
      </footer>
    </div>
  );
}

export default JobDetailsFullView;
