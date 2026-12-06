import React from 'react';

export default function SignupPage() {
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
      <a href={"index.html"}>Home</a>
      </li>
      <li>
      <a href={"about.html"}>About Us</a>
      </li>
      <li>
      <a href={"contact.html"}>Contact Us</a>
      </li>
      <li>
      <a className={"active"} href={"signup.html"}>Sign Up</a>
      </li>
      <li>
      <a href={"login.html"}>Login</a>
      </li>
      <li>
      <a href={"logout.html"}>Logout</a>
      </li>
      </ul>
      <button aria-expanded={"false"} aria-label={"Open navigation menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </nav>
      </header>
      {/* ================= SIGNUP HERO ================= */}
      <main>
      <section className={"signup-section"}>
      <div className={"signup-wrapper"}>
      {/* LEFT SIDE */}
      <div className={"signup-info"}>
      <span className={"signup-badge"}>
      <i className={"fa-solid fa-rocket"}></i>
      
                      Start Your Journey
      
                  </span>
      <h1>
                      Build Your Future
                      <span>With PrepPro.</span>
      </h1>
      <p>
                      Create your free PrepPro account and get access
                      to coding practice, company preparation,
                      interview resources and career guidance.
                  </p>
      <div className={"signup-features"}>
      <div className={"feature"}>
      <div className={"feature-icon"}>
      <i className={"fa-solid fa-code"}></i>
      </div>
      <div>
      <h3>Coding Practice</h3>
      <p>Improve your programming skills.</p>
      </div>
      </div>
      <div className={"feature"}>
      <div className={"feature-icon"}>
      <i className={"fa-solid fa-building"}></i>
      </div>
      <div>
      <h3>Company Preparation</h3>
      <p>Prepare for top recruiting companies.</p>
      </div>
      </div>
      <div className={"feature"}>
      <div className={"feature-icon"}>
      <i className={"fa-solid fa-chart-line"}></i>
      </div>
      <div>
      <h3>Track Your Progress</h3>
      <p>Monitor your preparation journey.</p>
      </div>
      </div>
      </div>
      </div>
      {/* RIGHT SIDE */}
      <div className={"signup-card"}>
      <div className={"form-header"}>
      <div className={"form-icon"}>
      <i className={"fa-solid fa-user-plus"}></i>
      </div>
      <h2>Create Account</h2>
      <p>
                          Join thousands of students preparing for placements.
                      </p>
      </div>
      <form id={"signupForm"}>
      <div className={"form-group"}>
      <label htmlFor={"name"}>
                              Full Name
                          </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-user"}></i>
      <input id={"name"} placeholder={"Enter your full name"} required={""} type={"text"} />
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"email"}>
                              Email Address
                          </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-envelope"}></i>
      <input id={"email"} placeholder={"Enter your email"} required={""} type={"email"} />
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"college"}>
                              College / University
                          </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      <input id={"college"} placeholder={"Enter your college"} required={""} type={"text"} />
      </div>
      </div>
      <div className={"form-row"}>
      <div className={"form-group"}>
      <label htmlFor={"year"}>
                                  Year
                              </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-calendar"}></i>
      <select id={"year"} required={""}>
      <option value={""}>
                                          Select
                                      </option>
      <option value={"1"}>
                                          1st Year
                                      </option>
      <option value={"2"}>
                                          2nd Year
                                      </option>
      <option value={"3"}>
                                          3rd Year
                                      </option>
      <option value={"4"}>
                                          4th Year
                                      </option>
      </select>
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"branch"}>
                                  Branch
                              </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-book"}></i>
      <input id={"branch"} placeholder={"CSE"} required={""} type={"text"} />
      </div>
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"password"}>
                              Password
                          </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-lock"}></i>
      <input id={"password"} placeholder={"Create a password"} required={""} type={"password"} />
      <button aria-label={"Toggle password visibility"} className={"password-toggle"} id={"togglePassword"} type={"button"}>
      <i className={"fa-solid fa-eye"}></i>
      </button>
      </div>
      </div>
      <div className={"form-group"}>
      <label htmlFor={"confirmPassword"}>
                              Confirm Password
                          </label>
      <div className={"input-box"}>
      <i className={"fa-solid fa-lock"}></i>
      <input id={"confirmPassword"} minLength={"6"} placeholder={"Confirm your password"} required={""} type={"password"} />
      </div>
      </div>
      <div className={"terms"}>
      <input id={"terms"} required={""} type={"checkbox"} />
      <label htmlFor={"terms"}>
      
                              I agree to the
                              <a href={"#"}>Terms &amp; Conditions</a>
      </label>
      </div>
      <button className={"signup-btn"} type={"submit"}>
      
                          Create Free Account
      
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      <div className={"success-message"} id={"successMessage"}>
      <i className={"fa-solid fa-circle-check"}></i>
      
                          Account created successfully!
                      </div>
      <div className={"login-link"}>
      
                          Already have an account?
      
                          <a href={"login.html"}>
                              Login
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
