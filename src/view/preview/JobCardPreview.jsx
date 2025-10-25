import JobCard from './../jsx/JobCard';
import JobCardModel from './../../model/JobCardModel';

const jobModel = new JobCardModel(
  "Software Engineer",
  "CodeFoundry",
  "https://i.etsystatic.com/40317824/r/il/339134/4827441773/il_570xN.4827441773_887m.jpg",
  "https://example.com/job/software-engineer"
);

const jobs = Array(19).fill(jobModel);

function JobCardPreview() {
  return jobs.map((job, index) => (
        <JobCard key={index} job={job} />
 ))}


export default JobCardPreview;


