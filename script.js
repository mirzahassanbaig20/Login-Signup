// Sign Up
function signUp() {
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  if (!username || !password) {
    alert("Please fill all fields.");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ username, password }));
  alert("Account created successfully!");
  window.location.href = "index.html";
}

// Login
function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (storedUser && storedUser.username === username && storedUser.password === password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "blog.html";
  } else {
    alert("Invalid credentials.");
  }
}

// Check if user is logged in
function checkLogin() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// Submit Blog
function submitBlog() {
  const writer = document.getElementById("writer").value;
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (!writer || !title || !content) {
    alert("Please fill in all fields.");
    return;
  }

  const blog = { writer, title, content };
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  blogs.push(blog);
  localStorage.setItem("blogs", JSON.stringify(blogs));

  displayBlogs();

  // Clear input
  document.getElementById("writer").value = "";
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}

// Display Blogs
function displayBlogs() {
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const container = document.getElementById("blogsContainer");

  if (!container) return;

  container.innerHTML = "";
  blogs.reverse().forEach(blog => {
    const div = document.createElement("div");
    div.className = "blog-post";
    div.innerHTML = `
      <h3>${blog.title}</h3>
      <p><strong>${blog.writer}</strong></p>
      <p>${blog.content}</p>
    `;
    container.appendChild(div);
  });
}