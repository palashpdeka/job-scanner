import React from 'react';
import './../css/JobCard.css';

function JobCard({ jobRole, companyName, companyLogo, jobLink }) {
  return (
    <div className="job-card">
      <div className="job-role">{jobRole}</div>

      <div className="job-row">
        <span className="company-name">{companyName}</span>
        <img src={companyLogo} alt={`${companyName} logo`} className="company-logo" />
      </div>

      <a href={jobLink} target="_blank" rel="noopener noreferrer" className="job-link">
        View Job
      </a>
    </div>
  );
}

export default JobCard;
