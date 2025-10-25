class JobCardModel {
  jobRole: string;
  companyName: string;
  companyLogo: string;
  jobLink: string;

  constructor(
    jobRole: string = "N/A",
    companyName: string = "Unknown Company",
    companyLogo: string = "/default-logo.png",
    jobLink: string = "#"
  ) {
    this.jobRole = jobRole;
    this.companyName = companyName;
    this.companyLogo = companyLogo;
    this.jobLink = jobLink;
  }
}

export default JobCardModel;