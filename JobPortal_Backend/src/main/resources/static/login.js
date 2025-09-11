document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role")?.value; // optional in case you want to send role

  const messageEl = document.getElementById("message");

  try {
    const response = await fetch("http://localhost:8080/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }) // include role if needed
    });

    if (response.ok) {
      const user = await response.json();
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      messageEl.style.color = "green";
      messageEl.innerText = "Login successful! Redirecting...";

      if (user.role === "RECRUITER") {
        window.location.href = "/dashboard_recruiter.html";
      } else {
        window.location.href = "/all-jobs.html";
      }
    } else {
      const errorText = await response.text();
      messageEl.style.color = "red";

      if (errorText.includes("not found")) {
        messageEl.innerText = "User not registered. Please sign up first.";
      } else if (errorText.includes("Invalid password")) {
        messageEl.innerText = "Incorrect password. Please try again.";
      } else {
        messageEl.innerText = "Login failed. " + errorText;
      }
    }
  } catch (error) {
    messageEl.style.color = "red";
    messageEl.innerText = "Error connecting to server";
    console.error("Network error:", error);
  }
});