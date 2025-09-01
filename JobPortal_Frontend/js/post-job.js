document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  // --- Create Toast Container if not exists ---
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    document.body.appendChild(toastContainer);
  }

  // --- Function to show toast ---
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.classList.add("toast", type);
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add("show"), 100);

    // Remove after 3s
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // --- Check if recruiter is logged in ---
  if (!loggedInUser || loggedInUser.role !== "RECRUITER") {
    showToast("You must be logged in as a recruiter to post a job.", "error");
    setTimeout(() => (window.location.href = "login.html"), 2000);
    return;
  }

  const form = document.querySelector(".job-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const jobData = {
      title: document.getElementById("title").value.trim(),
      company: document.getElementById("company").value.trim(),
      location: document.getElementById("location").value.trim(),
      salary: document.getElementById("salary").value.trim(),
      description: document.getElementById("description").value.trim(),
      postedByEmail: loggedInUser.email
    };

    try {
      const response = await fetch("http://localhost:8080/api/jobs/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobData)
      });

      if (response.ok) {
        showToast("Job posted successfully!", "success");
        form.reset();
      } else {
        const errorText = await response.text();
        showToast("Error posting job: " + errorText, "error");
      }
    } catch (error) {
      console.error("Network error:", error);
      showToast("Error connecting to server", "error");
    }
  });
});