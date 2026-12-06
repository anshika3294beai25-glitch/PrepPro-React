import React from 'react';

export default function HomePage() {
  return (
    <>
      
      {/* ================= NAVIGATION ================= */}
      <header className={"navbar"}>
      <div className={"nav-container"}>
      <div className={"logo"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
                      PrepPro
                  </div>
      <nav className={"main-nav"}>
      <a className={"nav-link active"} href={"index.html"}>
                          Home
                      </a>
      <a className={"nav-link"} href={"dashboard.html"}>
                          Dashboard
                      </a>
      <a className={"nav-link"} href={"aptitude.html"}>
                          Aptitude
                      </a>
      <a className={"nav-link"} href={"coding.html"}>
                          Coding
                      </a>
      <a className={"nav-link"} href={"companies.html"}>
                          Companies
                      </a>
      <a className={"nav-link"} href={"resume.html"}>
                          Resume
                      </a>
      <a className={"nav-link"} href={"mock-tests.html"}>
                          Mock Tests
                      </a>
      <a className={"nav-link"} href={"interview.html"}>
                          Interview Questions
                      </a>
      <a className={"nav-link"} href={"resources.html"}>
                          Roadmap
                      </a>
      <a className={"nav-link"} href={"about.html"}>
                          About
                      </a>
      <a className={"nav-link"} href={"contact.html"}>
                          Contact
                      </a>
      </nav>
      <div className={"nav-buttons"}>
      <button aria-label={"Toggle dark mode"} id={"themeToggle"} type={"button"}>
                          🌙 Dark Mode
                      </button>
      <a className={"login-btn"} href={"login.html"}>
                          Login
                      </a>
      <a className={"signup-btn"} href={"signup.html"}>
                          Sign Up
                      </a>
      </div>
      <button aria-expanded={"false"} aria-label={"Open navigation menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </div>
      </header>
      {/* ================= MAIN ================= */}
      <main>
      {/* ================= HERO SECTION ================= */}
      <section className={"hero"}>
      <div className={"hero-container"}>
      <div className={"hero-content"}>
      <div className={"hero-badge"}>
                              🚀 Your Placement Journey Starts Here
                          </div>
      <h1>
                              Your Dream Job
                              <br />
      <span>Starts with Preparation</span>
      </h1>
      <p>
                              A complete platform to build your skills,
                              boost confidence and crack your dream placement.
                          </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"login.html#register"}>
                                  Get Started
                                  <span>→</span>
      </a>
      <a className={"secondary-btn"} href={"dashboard.html"}>
                                  Explore Courses
                              </a>
      </div>
      <div className={"hero-small-text"}>
                              ✓ Free to start   
                              ✓ Practice anytime   
                              ✓ Track your progress
                          </div>
      </div>
      {/* HERO ILLUSTRATION */}
      <div className={"hero-visual"}>
      <div className={"floating-shape shape-one"}></div>
      <div className={"floating-shape shape-two"}></div>
      <div className={"student-card"}>
      <div className={"student-head"}></div>
      <div className={"student-body"}></div>
      <div className={"laptop"}>
      <div className={"laptop-screen"}>
      <div className={"screen-header"}></div>
      <div className={"screen-line line-one"}></div>
      <div className={"screen-line line-two"}></div>
      <div className={"screen-line line-three"}></div>
      </div>
      <div className={"laptop-base"}></div>
      </div>
      </div>
      </div>
      </div>
      </section>
      {/* ================= STATISTICS ================= */}
      <section className={"statistics"}>
      <div className={"stat-box"}>
      <i className={"fa-solid fa-user-graduate"}></i>
      <h2>5000+</h2>
      <p>Students Registered</p>
      </div>
      <div className={"stat-box"}>
      <i className={"fa-solid fa-building"}></i>
      <h2>300+</h2>
      <p>Recruiting Companies</p>
      </div>
      <div className={"stat-box"}>
      <i className={"fa-solid fa-laptop-code"}></i>
      <h2>2500+</h2>
      <p>Coding Problems</p>
      </div>
      <div className={"stat-box"}>
      <i className={"fa-solid fa-award"}></i>
      <h2>98%</h2>
      <p>Placement Success</p>
      </div>
      </section>
      {/* ================= WHY PREPPRO ================= */}
      <section className={"why-section"}>
      <div className={"section-heading"}>
      <span className={"section-tag"}>
                          WHY PREPPRO?
                      </span>
      <h2>
                          Everything You Need to Get Placed
                      </h2>
      <p>
                          Prepare smarter with all your placement resources
                          available in one place.
                      </p>
      </div>
      <div className={"feature-grid"}>
      {/* Aptitude */}
      <article className={"feature-card"}>
      <div className={"feature-icon aptitude-icon"}>
                              %
                          </div>
      <h3>
                              Aptitude
                          </h3>
      <p>
                              Quantitative, logical and verbal aptitude
                              questions for all levels.
                          </p>
      <a href={"aptitude.html"}>
                              Practice Now →
                          </a>
      </article>
      {/* Coding */}
      <article className={"feature-card"}>
      <div className={"feature-icon coding-icon"}>
                              &lt;/&gt;
                          </div>
      <h3>
                              Coding
                          </h3>
      <p>
                              Practice DSA and coding problems
                              from beginner to advanced.
                          </p>
      <a href={"coding.html"}>
                              Start Coding →
                          </a>
      </article>
      {/* Mock Tests */}
      <article className={"feature-card"}>
      <div className={"feature-icon mock-icon"}>
                              ✓
                          </div>
      <h3>
                              Mock Tests
                          </h3>
      <p>
                              Take realistic mock tests and
                              improve your exam performance.
                          </p>
      <a href={"mock-tests.html"}>
                              Take Test →
                          </a>
      </article>
      {/* Resume */}
      <article className={"feature-card"}>
      <div className={"feature-icon resume-icon"}>
                              ▤
                          </div>
      <h3>
                              Resume Builder
                          </h3>
      <p>
                              Build a professional resume
                              that stands out.
                          </p>
      <a href={"resume.html"}>
                              Build Resume →
                          </a>
      </article>
      </div>
      </section>
      {/* ================= COMPANIES ================= */}
      <section className={"companies-section"} id={"companies"}>
      <div className={"section-header"} style={{marginBottom: "3rem"}}>
      <span>Our Elite Recruiters</span>
      <h2>Where Our Students Work</h2>
      <p>
                  Top global tech giants and high-growth companies
                  hire directly from our campus placement drives year after year.
              </p>
      </div>
      <div className={"companies-grid"}>
      {/* Google */}
      <div className={"company-logo-card company-google"}>
      <img alt={"Google Logo"} src={"images/google.png"} />
      <span>Google</span>
      </div>
      {/* Microsoft */}
      <div className={"company-logo-card company-microsoft"}>
      <img alt={"Microsoft Logo"} src={"images/microsoft.png"} />
      <span>Microsoft</span>
      </div>
      {/* Amazon */}
      <div className={"company-logo-card company-amazon"}>
      <img alt={"Amazon Logo"} src={"images/amazon.png"} />
      <span>Amazon</span>
      </div>
      {/* Meta */}
      <div className={"company-logo-card company-meta"}>
      <img alt={"Meta Logo"} src={"images/meta.png"} />
      <span>Meta</span>
      </div>
      {/* Netflix */}
      <div className={"company-logo-card company-netflix"}>
      <img alt={"Netflix Logo"} src={"images/netflix.png"} />
      <span>Netflix</span>
      </div>
      {/* Apple */}
      <div className={"company-logo-card company-apple"}>
      <img alt={"Apple Logo"} src={"images/apple.png"} />
      <span>Apple</span>
      </div>
      {/* Adobe */}
      <div className={"company-logo-card company-adobe"}>
      <img alt={"Adobe Logo"} src={"images/adobe.png"} />
      <span>Adobe</span>
      </div>
      {/* Oracle */}
      <div className={"company-logo-card company-oracle"}>
      <img alt={"Oracle Logo"} src={"images/oracle.png"} />
      <span>Oracle</span>
      </div>
      {/* Uber */}
      <div className={"company-logo-card company-uber"}>
      <img alt={"Uber Logo"} src={"images/uber.png"} />
      <span>Uber</span>
      </div>
      {/* Flipkart */}
      <div className={"company-logo-card company-flipkart"}>
      <img alt={"Flipkart Logo"} src={"images/flipkart.png"} />
      <span>Flipkart</span>
      </div>
      {/* TCS */}
      <div className={"company-logo-card company-tcs"}>
      <img alt={"TCS Logo"} src={"images/tcs.png"} />
      <span>TCS</span>
      </div>
      {/* Infosys */}
      <div className={"company-logo-card company-infosys"}>
      <img alt={"Infosys Logo"} loading={"lazy"} src={"images/Infosys.png"} />
      <span>Infosys</span>
      </div>
      {/* Wipro */}
      <div className={"company-logo-card company-wipro"}>
      <img alt={"Wipro Logo"} src={"images/wipro.png"} />
      <span>Wipro</span>
      </div>
      {/* Accenture */}
      <div className={"company-logo-card company-accenture"}>
      <img alt={"Accenture Logo"} src={"images/accenture.png"} />
      <span>Accenture</span>
      </div>
      {/* IBM */}
      <div className={"company-logo-card company-ibm"}>
      <img alt={"IBM Logo"} src={"images/ibm.png"} />
      <span>IBM</span>
      </div>
      </div>
      </section>
      {/* =========================================================
           WALL OF LOVE / STUDENT REVIEWS SECTION
      ========================================================= */}
      <section className={"reviews-section"} id={"reviews"}>
      <div className={"section-header reviews-header"}>
      <span>Wall of Love &amp; Success</span>
      <h2>Proven Track Record of Excellence</h2>
      <p>
                  Read genuine testimonials from students who secured
                  their dream offers at leading technology companies
                  using PrepPro.
              </p>
      </div>
      <div className={"reviews-grid"}>
      {/* ================= REVIEW 1 ================= */}
      <article className={"review-card card-google"}>
      <div className={"review-top"}>
      <div className={"review-header-row"}>
      <div className={"review-stars"}>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      </div>
      <span className={"company-badge-tag"}>
                              Google • 42 LPA
                          </span>
      </div>
      <p className={"review-text"}>
                          "PrepPro completely transformed how I prepared
                          for company online assessments. The curated DSA
                          problem lists and company mock rounds gave me
                          the exact edge I needed to crack Google!"
                      </p>
      </div>
      <div className={"review-profile"}>
      <div className={"review-avatar-wrap"}>
      <div className={"review-avatar"}>
                              AK
                          </div>
      <div className={"verified-badge"}>
      <i className={"fa-solid fa-check"}></i>
      </div>
      </div>
      <div className={"review-info"}>
      <h4>
                              Aarav Kapoor
                          </h4>
      <p>
                              Software Engineer
                              <span>@ Google</span>
      </p>
      </div>
      </div>
      </article>
      {/* ================= REVIEW 2 ================= */}
      <article className={"review-card card-microsoft"}>
      <div className={"review-top"}>
      <div className={"review-header-row"}>
      <div className={"review-stars"}>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      </div>
      <span className={"company-badge-tag"}>
                              Microsoft • 38 LPA
                          </span>
      </div>
      <p className={"review-text"}>
                          "The core CS study guides for OS and DBMS were
                          absolute gold standards. The concise notes helped
                          me revise everything right before interview day."
                      </p>
      </div>
      <div className={"review-profile"}>
      <div className={"review-avatar-wrap"}>
      <div className={"review-avatar"}>
                              PS
                          </div>
      <div className={"verified-badge"}>
      <i className={"fa-solid fa-check"}></i>
      </div>
      </div>
      <div className={"review-info"}>
      <h4>
                              Priya Sharma
                          </h4>
      <p>
                              SDE
                              <span>@ Microsoft</span>
      </p>
      </div>
      </div>
      </article>
      {/* ================= REVIEW 3 ================= */}
      <article className={"review-card card-amazon"}>
      <div className={"review-top"}>
      <div className={"review-header-row"}>
      <div className={"review-stars"}>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      </div>
      <span className={"company-badge-tag"}>
                              Amazon • 32 LPA
                          </span>
      </div>
      <p className={"review-text"}>
                          "Having a centralized portal inside our university
                          dashboard for tracking upcoming tech drives kept
                          me accountable and fully informed. Highly
                          recommended for every student!"
                      </p>
      </div>
      <div className={"review-profile"}>
      <div className={"review-avatar-wrap"}>
      <div className={"review-avatar"}>
                              RV
                          </div>
      <div className={"verified-badge"}>
      <i className={"fa-solid fa-check"}></i>
      </div>
      </div>
      <div className={"review-info"}>
      <h4>
                              Rohan Verma
                          </h4>
      <p>
                              Backend Developer
                              <span>@ Amazon</span>
      </p>
      </div>
      </div>
      </article>
      {/* ================= REVIEW 4 ================= */}
      <article className={"review-card card-meta"}>
      <div className={"review-top"}>
      <div className={"review-header-row"}>
      <div className={"review-stars"}>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      </div>
      <span className={"company-badge-tag"}>
                              Meta • 45 LPA
                          </span>
      </div>
      <p className={"review-text"}>
                          "The system design modules were phenomenal.
                          Tackling real-world scalability problems prepared
                          me thoroughly for rigorous developer interviews."
                      </p>
      </div>
      <div className={"review-profile"}>
      <div className={"review-avatar-wrap"}>
      <div className={"review-avatar"}>
                              NS
                          </div>
      <div className={"verified-badge"}>
      <i className={"fa-solid fa-check"}></i>
      </div>
      </div>
      <div className={"review-info"}>
      <h4>
                              Neha Singh
                          </h4>
      <p>
                              Frontend Engineer
                              <span>@ Meta</span>
      </p>
      </div>
      </div>
      </article>
      {/* ================= REVIEW 5 ================= */}
      <article className={"review-card card-IBM"}>
      <div className={"review-top"}>
      <div className={"review-header-row"}>
      <div className={"review-stars"}>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      </div>
      <span className={"company-badge-tag"}>
                              IBM • 40 LPA
                          </span>
      </div>
      <p className={"review-text"}>
                          "From resume preparation to mock HR interviews,
                          every tool provided by PrepPro is built with
                          meticulous detail. It gave me the competitive
                          edge I desperately needed."
                      </p>
      </div>
      <div className={"review-profile"}>
      <div className={"review-avatar-wrap"}>
      <div className={"review-avatar"}>
                              KM
                          </div>
      <div className={"verified-badge"}>
      <i className={"fa-solid fa-check"}></i>
      </div>
      </div>
      <div className={"review-info"}>
      <h4>
                              Karan Mehta
                          </h4>
      <p>
                              Software Engineer
                              <span>@ Stripe</span>
      </p>
      </div>
      </div>
      </article>
      {/* ================= REVIEW 6 ================= */}
      <article className={"review-card card-netflix"}>
      <div className={"review-top"}>
      <div className={"review-header-row"}>
      <div className={"review-stars"}>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      <i className={"fa-solid fa-star"}></i>
      </div>
      <span className={"company-badge-tag"}>
                              Netflix • 44 LPA
                          </span>
      </div>
      <p className={"review-text"}>
                          "An incredible ecosystem! The progress trackers
                          and placement alerts ensured I never missed a
                          single application deadline. Truly a game-changer."
                      </p>
      </div>
      <div className={"review-profile"}>
      <div className={"review-avatar-wrap"}>
      <div className={"review-avatar"}>
                              DP
                          </div>
      <div className={"verified-badge"}>
      <i className={"fa-solid fa-check"}></i>
      </div>
      </div>
      <div className={"review-info"}>
      <h4>
                              Divya Patel
                          </h4>
      <p>
                              Cloud Engineer
                              <span>@ Netflix</span>
      </p>
      </div>
      </div>
      </article>
      </div>
      </section>
      {/* ================= PLACEMENT RESOURCES ================= */}
      <section className={"resources-section"} id={"resources"}>
      <div className={"section-header"}>
      <span>Student Success Hub</span>
      <h2>University Placement Roadmaps</h2>
      <p>
                  Step-by-step guides developed by senior batch alumni
                  and expert industry mentors.
              </p>
      </div>
      <div className={"resources-grid"}>
      {/* SECOND YEAR */}
      <div className={"resource-card"}>
      <div className={"resource-banner"}>
      <i className={"fa-solid fa-user-graduate"}></i>
      <span>Second Year Blueprint</span>
      </div>
      <div className={"resource-body"}>
      <ul>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Build fundamental coding logic</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Pick primary language (Java/C++)</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Participate in Codeforces/LeetCode</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Contribute to open-source projects</span>
      </li>
      </ul>
      <a className={"resource-btn"} href={"resources.html"}>
                      Access Guide
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      {/* THIRD YEAR */}
      <div className={"resource-card"}>
      <div className={"resource-banner"}>
      <i className={"fa-solid fa-laptop-code"}></i>
      <span>Third Year Prep Strategy</span>
      </div>
      <div className={"resource-body"}>
      <ul>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Solve top interview question sets</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Learn Core CS subjects thoroughly</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Build 2 full-stack capstone projects</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Apply for competitive summer internships</span>
      </li>
      </ul>
      <a className={"resource-btn"} href={"resources.html"}>
                      Access Guide
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      {/* FINAL YEAR */}
      <div className={"resource-card"}>
      <div className={"resource-banner"}>
      <i className={"fa-solid fa-briefcase"}></i>
      <span>Final Year Placement Rush</span>
      </div>
      <div className={"resource-body"}>
      <ul>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Resume &amp; Portfolio optimization</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Mock HR &amp; System Design interviews</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Company-specific online test prep</span>
      </li>
      <li>
      <i className={"fa-solid fa-check"}></i>
      <span>Salary negotiation guidelines</span>
      </li>
      </ul>
      <a className={"resource-btn"} href={"resources.html"}>
                      Access Guide
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </div>
      </div>
      </section>
      {/* ================= NEWSLETTER ================= */}
      <section className={"newsletter"}>
      <div className={"newsletter-content"}>
      <span className={"newsletter-tag"}>STAY CONNECTED</span>
      <h2>Stay Updated With PrepPro</h2>
      <p>
                  Subscribe to receive placement tips, coding challenges,
                  interview updates, and career guidance directly in your inbox.
              </p>
      <form id={"newsletterForm"}>
      <label className={"sr-only"} htmlFor={"email"}>Email address</label>
      <input id={"email"} placeholder={"Enter your email address"} required={""} type={"email"} />
      <button type={"submit"}>
                      Subscribe
                  </button>
      </form>
      </div>
      </section>
      </main>
    </>
  );
}
