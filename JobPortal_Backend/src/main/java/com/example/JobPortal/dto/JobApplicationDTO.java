package com.example.JobPortal.dto;

public class JobApplicationDTO {
    private Long id;
    private Long jobId;
    private String seekerEmail;
    private String resumeLink;
    private String jobTitle;

    public JobApplicationDTO() {}

    public JobApplicationDTO(Long id, Long jobId, String seekerEmail, String resumeLink, String jobTitle) {
        this.id = id;
        this.jobId = jobId;
        this.seekerEmail = seekerEmail;
        this.resumeLink = resumeLink;
        this.jobTitle = jobTitle;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getJobId() { return jobId; }
    public void setJobId(Long jobId) { this.jobId = jobId; }

    public String getSeekerEmail() { return seekerEmail; }
    public void setSeekerEmail(String seekerEmail) { this.seekerEmail = seekerEmail; }

    public String getResumeLink() { return resumeLink; }
    public void setResumeLink(String resumeLink) { this.resumeLink = resumeLink; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
}