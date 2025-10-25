import './../css/JobCard.css';

function JobCard({ job }) {
  return (
    <div className="job-card">
      <div className="job-role">{job.jobRole}</div>

      <div className="job-row">
        <span className="company-name">{job.companyName}</span>
        <img
          src={job.companyLogo}
          alt={`${job.companyName} logo`}
          className="company-logo"
        />
      </div>

      <a
        href={job.jobLink}
        target="_blank"
        rel="noopener noreferrer"
        className="job-link"
      >
        View Job
      </a>
    </div>
  );
}

export default JobCard;
