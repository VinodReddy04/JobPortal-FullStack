// function showToast(message, type = "info") {
//   const container = document.getElementById("toastContainer");
//   const toast = document.createElement("div");
//   toast.className = `toast ${type}`;
//   toast.innerText = message;

//   container.appendChild(toast);

//   // Trigger animation
//   setTimeout(() => toast.classList.add("show"), 100);

//   // Remove after 3s
//   setTimeout(() => {
//     toast.classList.remove("show");
//     setTimeout(() => toast.remove(), 300);
//   }, 3000);
// }

// document.addEventListener("DOMContentLoaded", async () => {
//   const jobList = document.getElementById("jobList");
//   const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

//   try {
//     // 1. Fetch all jobs
//     const res = await fetch("http://localhost:8080/api/jobs/all");
//     if (!res.ok) throw new Error("Failed to fetch jobs");
//     const jobs = await res.json();

//     // 2. Fetch user's applications (if logged in as applicant)
//     let myApplications = [];
//     if (loggedInUser && (loggedInUser.role === "JOBSEEKER" || loggedInUser.role === "APPLICANT")) {
//       const appsRes = await fetch(`http://localhost:8080/applications/my-applications/${loggedInUser.id}`);
//       if (appsRes.ok) {
//         myApplications = await appsRes.json();
//       }
//     }

//     // 3. Clear list
//     jobList.innerHTML = "";

//     if (jobs.length === 0) {
//       jobList.innerHTML = "<p>No jobs available right now.</p>";
//       return;
//     }

//     // 4. Render job cards
//     jobs.forEach(job => {
//       const jobCard = document.createElement("div");
//       jobCard.classList.add("job-card");

//       const alreadyApplied = myApplications.some(app => app.job.id === job.id);

//       jobCard.innerHTML = `
//         <h3>${job.title}</h3>
//         <p><strong>Company:</strong> ${job.company}</p>
//         <p><strong>Location:</strong> ${job.location}</p>
//         <p><strong>Salary:</strong> ${job.salary || "Not specified"}</p>
//         <button 
//           ${alreadyApplied ? "disabled" : ""} 
//           data-jobid="${job.id}" 
//           style="padding: 8px 14px; border: none; border-radius: 5px; cursor: pointer;
//                  background-color: ${alreadyApplied ? "#888" : "#28a745"}; 
//                  color: white;">
//           ${alreadyApplied ? "Applied" : "Apply"}
//         </button>
//       `;

//       if (!alreadyApplied && loggedInUser && (loggedInUser.role === "JOBSEEKER" || loggedInUser.role === "APPLICANT")) {
//         jobCard.querySelector("button").addEventListener("click", () => applyToJob(job.id, jobCard));
//       }

//       jobList.appendChild(jobCard);
//     });

//   } catch (err) {
//     jobList.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
//   }
// });

// async function applyToJob(jobId, jobCard) {
//   const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//   if (!loggedInUser) {
//     showToast("Please log in to apply for jobs.", "error");
//     return;
//   }

//   try {
//     // ✅ Backend expects query params, not JSON
//     const res = await fetch(`http://localhost:8080/applications/apply?userId=${loggedInUser.id}&jobId=${jobId}`, {
//       method: "POST"
//     });

//     if (res.ok) {
//       showToast("Application submitted successfully!", "success");
//       const button = jobCard.querySelector("button");
//       button.textContent = "Applied";
//       button.disabled = true;
//       button.style.backgroundColor = "#888"; 
//       button.style.cursor = "not-allowed";
//     } else {
//       const errorText = await res.text();
//       showToast(`Failed to apply: ${errorText}`, "error");
//     }
//   } catch (error) {
//     showToast("Error connecting to server.", "error");
//   }
// }
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerText = message;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add("show"), 100);

  // Remove after 3s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

document.addEventListener("DOMContentLoaded", async () => {
  const jobList = document.getElementById("jobList");
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  try {
    // 1. Fetch all jobs
    const res = await fetch("http://localhost:8080/api/jobs/all");
    if (!res.ok) throw new Error("Failed to fetch jobs");
    const jobs = await res.json();

    // 2. Fetch user's applications (if logged in as applicant)
    let myApplications = [];
    if (loggedInUser && (loggedInUser.role === "JOBSEEKER" || loggedInUser.role === "APPLICANT")) {
      const appsRes = await fetch(`http://localhost:8080/applications/my-applications/${loggedInUser.id}`);
      if (appsRes.ok) {
        myApplications = await appsRes.json();
      }
    }

    // 3. Clear list
    jobList.innerHTML = "";

    if (jobs.length === 0) {
      jobList.innerHTML = "<p>No jobs available right now.</p>";
      return;
    }

    // 4. Render job cards
    jobs.forEach(job => {
      const jobCard = document.createElement("div");
      jobCard.classList.add("job-card");

      const alreadyApplied = myApplications.some(app => app.job.id === job.id);

      jobCard.innerHTML = `
        <h3>${job.title}</h3>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Salary:</strong> ${job.salary || "Not specified"}</p>
        <p><strong>Description:</strong> ${job.description || "No description provided"}</p>
        <button 
          ${alreadyApplied ? "disabled" : ""} 
          data-jobid="${job.id}" 
          style="padding: 8px 14px; border: none; border-radius: 5px; cursor: pointer;
                 background-color: ${alreadyApplied ? "#888" : "#28a745"}; 
                 color: white;">
          ${alreadyApplied ? "Applied" : "Apply"}
        </button>
      `;

      if (!alreadyApplied && loggedInUser && (loggedInUser.role === "JOBSEEKER" || loggedInUser.role === "APPLICANT")) {
        jobCard.querySelector("button").addEventListener("click", () => applyToJob(job.id, jobCard));
      }

      jobList.appendChild(jobCard);
    });

  } catch (err) {
    jobList.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});

async function applyToJob(jobId, jobCard) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    showToast("Please log in to apply for jobs.", "error");
    return;
  }

  try {
    // ✅ Backend expects query params, not JSON
    const res = await fetch(`http://localhost:8080/applications/apply?userId=${loggedInUser.id}&jobId=${jobId}`, {
      method: "POST"
    });

    if (res.ok) {
      showToast("Application submitted successfully!", "success");
      const button = jobCard.querySelector("button");
      button.textContent = "Applied";
      button.disabled = true;
      button.style.backgroundColor = "#888"; 
      button.style.cursor = "not-allowed";
    } else {
      const errorText = await res.text();
      showToast(`Failed to apply: ${errorText}`, "error");
    }
  } catch (error) {
    showToast("Error connecting to server.", "error");
  }
}