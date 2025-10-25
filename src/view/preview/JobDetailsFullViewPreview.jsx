import React from 'react';
import JobDetailsFullView from './../jsx/JobDetailsFullView';
import JobDetailsFullViewModel from './../../model/JobDetailsFullViewModel';

const jobDetails = new JobDetailsFullViewModel(
  "Senior Software Engineer",
  "CodeFoundry",
  "https://i.etsystatic.com/40317824/r/il/339134/4827441773/il_570xN.4827441773_887m.jpg",
  "CF-2025-001",
  "We’re looking for a Senior Software Engineer with 5+ years of experience in building scalable web applications.",
  "Guwahati, Assam",
  "Senior Level",
  "₹15–25 LPA",
  "https://google.com"
);

function JobDetailsPreview() {
  return <JobDetailsFullView jobDetailsFullViewModel={jobDetails} />;
}

export default JobDetailsPreview;
