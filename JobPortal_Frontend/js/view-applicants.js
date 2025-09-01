document.addEventListener("DOMContentLoaded", async () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser || loggedInUser.role !== "RECRUITER") {
    alert("You must be logged in as a recruiter to view applicants.");
    window.location.href = "../login.html";
    return;
  }

  const container = document.getElementById("applicantContainer");

  try {
    // ✅ Fetch all jobs posted by recruiter (backend expects query param)
    const jobsResponse = await fetch(`http://localhost:8080/applications/my-jobs?recruiterEmail=${loggedInUser.email}`);
    if (!jobsResponse.ok) throw new Error("Failed to fetch jobs");
    const jobs = await jobsResponse.json();

    container.innerHTML = "";

    if (jobs.length === 0) {
      container.innerHTML = "<p>No jobs posted yet.</p>";
      return;
    }

    // ✅ Loop through jobs and fetch applicants per job
    for (const job of jobs) {
      const applicantsResponse = await fetch(`http://localhost:8080/applications/${job.id}/applicants`);
      if (!applicantsResponse.ok) throw new Error(`Failed to fetch applicants for job ${job.title}`);
      const applicants = await applicantsResponse.json();

      if (applicants.length === 0) {
        const noApplicantCard = document.createElement("div");
        noApplicantCard.classList.add("applicant-card");
        noApplicantCard.innerHTML = `
          <h3>${job.title}</h3>
          <p>No applicants for this job.</p>
        `;
        container.appendChild(noApplicantCard);
      } else {
        applicants.forEach(applicant => {
          const card = document.createElement("div");
          card.classList.add("applicant-card");
          card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Applicant Email:</strong> ${applicant.user.email}</p>
            ${applicant.resumeLink ? `<a class="resume-btn" href="${applicant.resumeLink}" target="_blank">View Resume</a>` : ""}
          `;
          container.appendChild(card);
        });
      }
    }
  } catch (error) {
    console.error("Error loading jobs/applicants:", error);
    container.innerHTML = "<p style='color:red;'>Error: Failed to fetch data</p>";
  }
});