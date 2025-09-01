// document.addEventListener("DOMContentLoaded", async () => {
//   const applicationsList = document.getElementById("applicationsList");

//   const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//   if (!loggedInUser) {
//     applicationsList.innerHTML = "<p>Please log in to view your applications.</p>";
//     return;
//   }

//   try {
//     // Fetch applications for the logged-in seeker
//     const res = await fetch(`http://localhost:8080/applications/seeker/${loggedInUser.email}`);
//     if (!res.ok) throw new Error("Failed to fetch applications");

//     const applications = await res.json();
//     applicationsList.innerHTML = "";

//     if (applications.length === 0) {
//       applicationsList.innerHTML = "<p>You haven't applied to any jobs yet.</p>";
//       return;
//     }

//     for (const app of applications) {
//       // Fetch job details using jobId
//       const jobRes = await fetch(`http://localhost:8080/api/jobs/${app.jobId}`);
//       const job = jobRes.ok ? await jobRes.json() : { title: "Unknown", company: "Unknown" };

//       const card = document.createElement("div");
//       card.classList.add("application-card");

//       card.innerHTML = `
//         <h3>${job.title}</h3>
//         <p><strong>Company:</strong> ${job.company || "N/A"}</p>
//         <p><strong>Status:</strong> ${app.status || "Pending"}</p>
//       `;

//       applicationsList.appendChild(card);
//     }
//   } catch (err) {
//     applicationsList.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
//   }
// });
document.addEventListener("DOMContentLoaded", async () => {
  const applicationsList = document.getElementById("applicationsList");
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    applicationsList.innerHTML = "<p>Please log in to view your applications.</p>";
    return;
  }

  try {
    // ✅ Use userId (not email)
    const res = await fetch(`http://localhost:8080/applications/my-applications/${loggedInUser.id}`);
    if (!res.ok) throw new Error("Failed to fetch applications");

    const applications = await res.json();
    applicationsList.innerHTML = "";

    if (applications.length === 0) {
      applicationsList.innerHTML = "<p>You haven't applied to any jobs yet.</p>";
      return;
    }

    // ✅ Each application already contains job details
    applications.forEach(app => {
      const job = app.job || {};

      const card = document.createElement("div");
      card.classList.add("application-card");

      card.innerHTML = `
        <h3>${job.title || "Unknown Job"}</h3>
        <p><strong>Company:</strong> ${job.company || "N/A"}</p>
        <p><strong>Location:</strong> ${job.location || "N/A"}</p>
        <p><strong>Status:</strong> ${app.status || "Pending"}</p>
      `;

      applicationsList.appendChild(card);
    });
  } catch (err) {
    applicationsList.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});