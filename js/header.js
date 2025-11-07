// <!-- Header Section -->

document.getElementById('header').innerHTML +=
`
<header>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#">
        <img src="assets/logo.png" alt="Excellent Coaching Logo" width="40" class="me-2" />
        Excellent Coaching
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-end" id="navbarNavDropdown">
        <ul class="navbar-nav align-items-lg-center">
          <li class="nav-item"><a class="nav-link active" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link active" href="about.html">About</a></li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
              Various Centers
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><a class="dropdown-item" href="faculty.html">Faculty</a></li>
              <li><a class="dropdown-item" href="success stories.html">Success Stories</a></li>
              <li><a class="dropdown-item" href="courses.html">Courses</a></li>
            </ul>
          </li>

          <li class="nav-item"><a class="nav-link" href="gallery.html">Gallery</a></li>
          <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>

          <li class="nav-item d-flex ms-lg-3">
            <a href="login.html" class="btn btn-outline-light btn-sm me-2">Login</a>
            <a href="signup.html" class="btn btn-warning btn-sm">Signup</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>
`
