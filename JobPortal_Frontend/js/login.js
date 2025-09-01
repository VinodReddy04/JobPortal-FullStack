// document.getElementById("loginForm").addEventListener("submit", async function (e) {
//   e.preventDefault();

//   const credentials = {
//     email: document.getElementById("email").value,
//     password: document.getElementById("password").value,
//     role: document.getElementById("role").value
//   };

//   try {
//     const response = await fetch("http://localhost:8080/api/users/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(credentials)
//     });

//     const messageEl = document.getElementById("message");

//     if (response.ok) {
//       const user = await response.json();

//       // Save logged-in user info
//       localStorage.setItem("loggedInUser", JSON.stringify(user));

//       messageEl.style.color = "green";
//       messageEl.innerText = "Login successful! Redirecting...";

//       // Redirect based on role
//       if (user.role === "RECRUITER") {
//         window.location.href = "recruiter/dashboard.html"; // Recruiter dashboard
//       } else {
//         window.location.href = "jobseeker/all-jobs.html"; // Job seeker dashboard
//       }
//     } else {
//       const errorText = await response.text();
//       messageEl.style.color = "red";
//       messageEl.innerText = "Invalid credentials: " + errorText;
//     }
//   } catch (error) {
//     document.getElementById("message").style.color = "red";
//     document.getElementById("message").innerText = "Error connecting to server";
//     console.error("Network error:", error);
//   }
// });
// document.getElementById("loginForm").addEventListener("submit", async function (e) {
//   e.preventDefault();

//   const credentials = {
//     email: document.getElementById("email").value.trim(),
//     password: document.getElementById("password").value.trim(),
//     role: document.getElementById("role").value
//   };

//   try {
//     const response = await fetch("http://localhost:8080/api/users/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(credentials)
//     });

//     const messageEl = document.getElementById("message");

//     if (response.ok) {
//       const user = await response.json();

//       // Save logged-in user info
//       localStorage.setItem("loggedInUser", JSON.stringify(user));

//       messageEl.style.color = "green";
//       messageEl.innerText = "Login successful! Redirecting...";

//       // Redirect based on role
//       if (user.role === "RECRUITER") {
//         window.location.href = "recruiter/dashboard.html"; 
//       } else {
//         window.location.href = "jobseeker/all-jobs.html"; 
//       }
//     } else {
//       // Backend sends plain text error ("User not found" OR "Invalid password")
//       const errorText = await response.text();
//       messageEl.style.color = "red";

//       if (errorText.includes("not found")) {
//         messageEl.innerText = "User not registered. Please sign up first.";
//       } else if (errorText.includes("Invalid password")) {
//         messageEl.innerText = "Incorrect password. Please try again.";
//       } else {
//         messageEl.innerText = "Login failed. " + errorText;
//       }
//     }
//   } catch (error) {
//     const messageEl = document.getElementById("message");
//     messageEl.style.color = "red";
//     messageEl.innerText = "Error connecting to server";
//     console.error("Network error:", error);
//   }
// });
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

      // Role-based redirect
      if (user.role === "RECRUITER") {
        window.location.href = "recruiter/dashboard.html";
      } else {
        window.location.href = "jobseeker/all-jobs.html";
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