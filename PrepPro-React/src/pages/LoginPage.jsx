import React from 'react';

export default function LoginPage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header>
      <nav className={"navbar"}>
      <a className={"logo"} href={"index.html"}>
      <span className={"logo-crown"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      </span>
      <span className={"logo-text"}>
                      PrepPro
                  </span>
      </a>
      <ul className={"nav-links"}>
      <li>
      <a href={"index.html"}>
                          Home
                      </a>
      </li>
      <li>
      <a href={"about.html"}>
                          About Us
                      </a>
      </li>
      <li>
      <a href={"contact.html"}>
                          Contact Us
                      </a>
      </li>
      <li>
      <a href={"signup.html"}>
                          Sign Up
                      </a>
      </li>
      <li>
      <a className={"active"} href={"login.html"}>
                          Login
                      </a>
      </li>
      </ul>
      <button aria-expanded={"false"} aria-label={"Open navigation menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </nav>
      </header>
      {/* ================= LOGIN SECTION ================= */}
      <main>
      <section className={"login-section"}>
      <div className={"login-container"}>
      {/* LEFT SIDE */}
      <div className={"login-info"}>
      <span className={"login-badge"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      
                      Welcome Back
      
                  </span>
      <h1>
                      Continue Your
                      <span>Placement Journey.</span>
      </h1>
      <p>
                      Login to PrepPro and continue your preparation,
                      track your progress, practice coding problems,
                      and get ready for your dream company.
                  </p>
      <div className={"login-features"}>
      <div className={"feature-item"}>
      <div className={"feature-icon"}>
      <i className={"fa-solid fa-code"}></i>
      </div>
      <div>
      <h3>
                                  Practice Coding
                              </h3>
      <p>
                                  Improve your problem-solving skills.
                              </p>
      </div>
      </div>
      <div className={"feature-item"}>
      <div className={"feature-icon"}>
      <i className={"fa-solid fa-chart-line"}></i>
      </div>
      <div>
      <h3>
                                  Track Progress
                              </h3>
      <p>
                                  Monitor your placement preparation.
                              </p>
      </div>
      </div>
      <div className={"feature-item"}>
      <div className={"feature-icon"}>
      <i className={"fa-solid fa-building"}></i>
      </div>
      <div>
      <h3>
                                  Prepare For Companies
                              </h3>
      <p>
                                  Practice company-specific questions.
                              </p>
      </div>
      </div>
      </div>
      </div>
      {/* RIGHT SIDE LOGIN CARD */}
      <div className={"login-card"}>
      <div className={"login-card-header"}>
      <div className={"card-logo"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      </div>
      <h2>
                          Login to PrepPro
                      </h2>
      <p>
                          Enter your details to continue
                      </p>
      </div>
      <form id={"loginForm"}>
      {/* EMAIL */}
      <div className={"input-group"}>
      <label htmlFor={"email"}>
                              Email Address
                          </label>
      <div className={"input-wrapper"}>
      <i className={"fa-solid fa-envelope"}></i>
      <input id={"email"} placeholder={"Enter your email"} required={""} type={"email"} />
      </div>
      </div>
      {/* PASSWORD */}
      <div className={"input-group"}>
      <div className={"password-label"}>
      <label htmlFor={"password"}>
                                  Password
                              </label>
      <a href={"#"} id={"forgotPassword"}>
                                  Forgot Password?
                              </a>
      </div>
      <div className={"input-wrapper"}>
      <i className={"fa-solid fa-lock"}></i>
      <input id={"password"} placeholder={"Enter your password"} required={""} type={"password"} />
      <button aria-label={"Toggle password visibility"} className={"password-toggle"} id={"passwordToggle"} type={"button"}>
      <i className={"fa-solid fa-eye"}></i>
      </button>
      </div>
      </div>
      {/* REMEMBER */}
      <div className={"remember-row"}>
      <label className={"remember"} htmlFor={"remember"}>
      <input id={"remember"} type={"checkbox"} />
      <span>
                                  Remember me
                              </span>
      </label>
      </div>
      {/* LOGIN BUTTON */}
      <button className={"login-btn"} type={"submit"}>
      
                          Login
      
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      {/* MESSAGE */}
      <div className={"login-message"} id={"loginMessage"}></div>
      {/* SIGN UP */}
      <div className={"signup-link"}>
      
                          Don't have an account?
      
                          <a href={"signup.html"}>
                              Create Account
                          </a>
      </div>
      </form>
      </div>
      </div>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      {/* BRAND */}
      <div className={"footer-column footer-brand"}>
      <h2>
      <i className={"fa-solid fa-crown"}></i>
                      PrepPro
                  </h2>
      <p>
                      Your trusted placement preparation partner.
                      Learn, Practice, Improve and Get Placed.
                  </p>
      </div>
      {/* QUICK LINKS */}
      <div className={"footer-column"}>
      <h3>Quick Links</h3>
      <ul>
      <li>
      <a href={"index.html"}>Home</a>
      </li>
      <li>
      <a href={"about.html"}>About Us</a>
      </li>
      <li>
      <a href={"contact.html"}>Contact Us</a>
      </li>
      <li>
      <a href={"signup.html"}>Register</a>
      </li>
      <li>
      <a href={"login.html"}>Login</a>
      </li>
      <li>
      <a href={"logout.html"}>
                          Logout
                      </a>
      </li>
      </ul>
      </div>
      {/* SERVICES */}
      <div className={"footer-column"}>
      <h3>Services</h3>
      <ul>
      <li>
      <a href={"#"}>Coding Practice</a>
      </li>
      <li>
      <a href={"#"}>Mock Tests</a>
      </li>
      <li>
      <a href={"#"}>Resume Builder</a>
      </li>
      <li>
      <a href={"#"}>Interview Questions</a>
      </li>
      <li>
      <a href={"#"}>Career Guidance</a>
      </li>
      </ul>
      </div>
      {/* FOLLOW US */}
      <div className={"footer-column"}>
      <h3>Follow Us</h3>
      <p className={"follow-text"}>
                      Follow PrepPro for the latest placement updates,
                      opportunities and career tips.
                  </p>
      <div className={"social-icons"}>
      <a aria-label={"Facebook"} href={"#"}>
      <i className={"fab fa-facebook-f"}></i>
      </a>
      <a aria-label={"Instagram"} href={"#"}>
      <i className={"fab fa-instagram"}></i>
      </a>
      <a aria-label={"LinkedIn"} href={"#"}>
      <i className={"fab fa-linkedin-in"}></i>
      </a>
      <a aria-label={"Twitter"} href={"#"}>
      <i className={"fa-brands fa-x-twitter"}></i>
      </a>
      <a aria-label={"YouTube"} href={"#"}>
      <i className={"fab fa-youtube"}></i>
      </a>
      </div>
      </div>
      </div>
      <hr />
      <div className={"copyright"}>
      
              © 2026 <strong>PrepPro</strong> | All Rights Reserved.
      
          </div>
      </footer>
    </>
  );
}
