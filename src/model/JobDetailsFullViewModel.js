class JobDetailsFullViewModel {
  constructor(
    jobRole,
    companyName,
    companyLogo,
    jobId,
    jobDescription,
    location,
    experienceLevel,
    salaryRange,
    applyLink
  ) {
    this.jobRole = jobRole || "N/A";
    this.companyName = companyName || "Unknown Company";
    this.companyLogo = companyLogo || "/default-logo.png";
    this.jobId = jobId || "Not Provided";
    this.jobDescription = jobDescription || "No description available.";
    this.location = location || "Location not specified";
    this.experienceLevel = experienceLevel || "Not specified";
    this.salaryRange = salaryRange || "Not disclosed";
    this.applyLink = applyLink || "#";
  }
}

export default JobDetailsFullViewModel;
