import React from 'react';
import './../css/JobDetailsFullView.css';

function JobDetailsFullView({jobDetailsFullViewModel}) {
  return (
    <div className="job-details-full-screen">
      <header className="job-header">
        <img
          src={jobDetailsFullViewModel.companyLogo}
          alt={`${jobDetailsFullViewModel.companyName} logo`}
          className="company-logo-large"
        />
        <div className="company-info">
          <h1 className="job-role">{jobDetailsFullViewModel.jobRole}</h1>
          <h2 className="company-name">{jobDetailsFullViewModel.companyName}</h2>
          <p className="job-id">
            <strong>Job ID:</strong> {jobDetailsFullViewModel.jobId}
          </p>
        </div>
      </header>

      <section className="job-body">
        <h3>Description</h3>
        <p className="job-description">{jobDetailsFullViewModel.jobDescription}</p>

        <div className="job-details">
          <p><strong>Location:</strong> {jobDetailsFullViewModel.location}</p>
          <p><strong>Experience Level:</strong> {jobDetailsFullViewModel.experienceLevel}</p>
          <p><strong>Salary Range:</strong> {jobDetailsFullViewModel.salaryRange}</p>
        </div>
      </section>

      <footer className="job-footer">
        <a
          href={jobDetailsFullViewModel.applyLink}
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
