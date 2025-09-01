document.getElementById("registerForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const userDetails = {
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value.trim(),
    phoneNumber: document.getElementById("phone").value.trim(),
    role: document.getElementById("role").value
  };

  console.log("Sending registration data:", userDetails);

  try {
    const response = await fetch("http://localhost:8080/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userDetails)
    });

    console.log("Response status:", response.status);

    const messageEl = document.getElementById("message");

    if (response.ok) {
      const user = await response.json();
      console.log("Registration success, user:", user);

      localStorage.setItem("loggedInUser", JSON.stringify(user));

      messageEl.style.color = "green";
      messageEl.innerText = "Registration successful! Redirecting...";

      setTimeout(() => {
        if (user.role === "RECRUITER") {
          window.location.href = "./recruiter/dashboard.html"; 
        } else {
          window.location.href = "./jobseeker/dashboard.html";
        }
      }, 1500);

    } else {
      const errorText = await response.text();
      console.error("Registration failed:", errorText);
      messageEl.style.color = "red";
      messageEl.innerText = "Registration failed: " + errorText;
    }
  } catch (error) {
    const messageEl = document.getElementById("message");
    messageEl.style.color = "red";
    messageEl.innerText = "Error connecting to server";
    console.error("Network error:", error);
  }
});