const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;
const icon = toggleBtn.querySelector("i");
const plans = document.querySelectorAll(".plan");
const menuBtn = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const closeSidebar = document.getElementById("close-sidebar");

// Load saved theme
if(localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  icon.classList.remove("fa-moon");
  icon.classList.add("fa-sun");
}

menuBtn.addEventListener("click", () => {
  sidebar.classList.add("active");
});

closeSidebar.addEventListener("click", () => {
  sidebar.classList.remove("active");
});

// Auto close when clicking a link
sidebar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
});

// Toggle theme on click
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if(body.classList.contains("dark")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    localStorage.setItem("theme", "light");
  }
});
plans.forEach(plan => {
  const btn = plan.querySelector("button");

  btn.addEventListener("click", () => {
    // Remove active from all plans
    plans.forEach(p => p.classList.remove("active"));
    // Add active to clicked plan
    plan.classList.add("active");
  });
});
