import React from 'react';

export default function CompaniesPage() {
  return (
    <>
      
      {/* ================= NAVIGATION ================= */}
      <header className={"navbar"}>
      <div className={"nav-container"}>
      {/* LOGO */}
      <a className={"logo"} href={"index.html"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      <span>PrepPro</span>
      </a>
      {/* NAVIGATION */}
      <nav className={"main-nav"}>
      <a className={"nav-link"} href={"index.html"}>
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
      <a className={"nav-link active"} href={"companies.html"}>
                      Companies
                  </a>
      <a className={"nav-link"} href={"resume.html"}>
                      Resume
                  </a>
      <a className={"nav-link"} href={"mock-tests.html"}>
                      Mock Tests
                  </a>
      <a className={"nav-link"} href={"interview.html"}>
                      Interview
                  </a>
      <a className={"nav-link"} href={"about.html"}>
                      About
                  </a>
      <a className={"nav-link"} href={"contact.html"}>
                      Contact
                  </a>
      </nav>
      {/* LOGIN / SIGNUP */}
      <div className={"nav-buttons"}>
      <a className={"login-btn"} href={"login.html"}>
                      Login
                  </a>
      <a className={"signup-btn"} href={"signup.html"}>
                      Sign Up
                  </a>
      </div>
      {/* MOBILE MENU */}
      <button aria-expanded={"false"} aria-label={"Open menu"} className={"menu-toggle"} id={"menuToggle"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </div>
      </header>
      <main>
      {/* ================= HERO ================= */}
      <section className={"company-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-building"}></i>
                  COMPANY PREPARATION
              </span>
      <h1>
      
                  Prepare for India's and World's
      
                  <span>leading recruiters.</span>
      </h1>
      <p>
      
                  Explore top companies, understand their hiring
                  process and prepare for your dream placement.
      
              </p>
      {/* SEARCH */}
      <div className={"search-box"}>
      <i className={"fa-solid fa-magnifying-glass"}></i>
      <label className={"sr-only"} htmlFor={"searchInput"}>Search companies</label>
      <input autoComplete={"off"} id={"searchInput"} placeholder={"Search Company..."} type={"text"} />
      <button id={"searchBtn"} type={"button"}>
      
                      Search
      
                      <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      </section>
      {/* ================= COMPANY SECTION ================= */}
      <section className={"company-section"}>
      <div className={"section-heading"}>
      <span>
                  TOP RECRUITERS
              </span>
      <h2>
                  Explore Your Dream Companies
              </h2>
      <p>
                  Discover leading companies and visit their official
                  career pages to explore opportunities.
              </p>
      </div>
      <div className={"company-grid"} id={"companyGrid"}>
      {/* GOOGLE */}
      <div className={"company-card"} data-company={"google"}>
      <div className={"company-logo"}>
      <img alt={"Google"} loading={"lazy"} src={"images/google.png"} />
      <i className={"fa-brands fa-google fallback-icon"}></i>
      </div>
      <h2>Google</h2>
      <div className={"package"}>
                      ₹35 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://careers.google.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* MICROSOFT */}
      <div className={"company-card"} data-company={"microsoft"}>
      <div className={"company-logo"}>
      <img alt={"Microsoft"} loading={"lazy"} src={"images/microsoft.png"} />
      <i className={"fa-brands fa-microsoft fallback-icon"}></i>
      </div>
      <h2>Microsoft</h2>
      <div className={"package"}>
                      ₹30 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://careers.microsoft.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* AMAZON */}
      <div className={"company-card"} data-company={"amazon"}>
      <div className={"company-logo"}>
      <img alt={"Amazon"} loading={"lazy"} src={"images/amazon.png"} />
      <i className={"fa-brands fa-amazon fallback-icon"}></i>
      </div>
      <h2>Amazon</h2>
      <div className={"package"}>
                      ₹28 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.amazon.jobs/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* META */}
      <div className={"company-card"} data-company={"meta"}>
      <div className={"company-logo"}>
      <img alt={"Meta"} loading={"lazy"} src={"images/meta.png"} />
      <i className={"fa-brands fa-meta fallback-icon"}></i>
      </div>
      <h2>Meta</h2>
      <div className={"package"}>
                      ₹40 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.metacareers.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* NETFLIX */}
      <div className={"company-card"} data-company={"netflix"}>
      <div className={"company-logo"}>
      <img alt={"Netflix"} loading={"lazy"} src={"images/netflix.png"} />
      <i className={"fa-solid fa-n fallback-icon"}></i>
      </div>
      <h2>Netflix</h2>
      <div className={"package"}>
                      ₹35 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://jobs.netflix.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* APPLE */}
      <div className={"company-card"} data-company={"apple"}>
      <div className={"company-logo"}>
      <img alt={"Apple"} loading={"lazy"} src={"images/apple.png"} />
      <i className={"fa-brands fa-apple fallback-icon"}></i>
      </div>
      <h2>Apple</h2>
      <div className={"package"}>
                      ₹30 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://jobs.apple.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* ADOBE */}
      <div className={"company-card"} data-company={"adobe"}>
      <div className={"company-logo"}>
      <img alt={"Adobe"} loading={"lazy"} src={"images/adobe.png"} />
      <i className={"fa-solid fa-a fallback-icon"}></i>
      </div>
      <h2>Adobe</h2>
      <div className={"package"}>
                      ₹28 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://careers.adobe.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* ORACLE */}
      <div className={"company-card"} data-company={"oracle"}>
      <div className={"company-logo"}>
      <img alt={"Oracle"} loading={"lazy"} src={"images/oracle.png"} />
      <i className={"fa-solid fa-database fallback-icon"}></i>
      </div>
      <h2>Oracle</h2>
      <div className={"package"}>
                      ₹20 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.oracle.com/careers/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* UBER */}
      <div className={"company-card"} data-company={"uber"}>
      <div className={"company-logo"}>
      <img alt={"Uber"} loading={"lazy"} src={"images/uber.png"} />
      <i className={"fa-solid fa-car fallback-icon"}></i>
      </div>
      <h2>Uber</h2>
      <div className={"package"}>
                      ₹30 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.uber.com/careers/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* FLIPKART */}
      <div className={"company-card"} data-company={"flipkart"}>
      <div className={"company-logo"}>
      <img alt={"Flipkart"} loading={"lazy"} src={"images/flipkart.png"} />
      <i className={"fa-solid fa-cart-shopping fallback-icon"}></i>
      </div>
      <h2>Flipkart</h2>
      <div className={"package"}>
                      ₹25 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.flipkartcareers.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* TCS */}
      <div className={"company-card"} data-company={"tcs"}>
      <div className={"company-logo"}>
      <img alt={"TCS"} loading={"lazy"} src={"images/tcs.png"} />
      <i className={"fa-solid fa-building fallback-icon"}></i>
      </div>
      <h2>TCS</h2>
      <div className={"package"}>
                      ₹7 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.tcs.com/careers"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* INFOSYS */}
      <div className={"company-card"} data-company={"infosys"}>
      <div className={"company-logo"}>
      <img alt={"Infosys"} loading={"lazy"} src={"images/Infosys.png"} />
      <i className={"fa-solid fa-building-columns fallback-icon"}></i>
      </div>
      <h2>Infosys</h2>
      <div className={"package"}>
                      ₹8 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.infosys.com/careers"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* WIPRO */}
      <div className={"company-card"} data-company={"wipro"}>
      <div className={"company-logo"}>
      <img alt={"Wipro"} loading={"lazy"} src={"images/wipro.png"} />
      <i className={"fa-solid fa-w fallback-icon"}></i>
      </div>
      <h2>Wipro</h2>
      <div className={"package"}>
                      ₹6.5 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://careers.wipro.com/"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      {/* ACCENTURE */}
      <div className={"company-card"} data-company={"accenture"}>
      <div className={"company-logo"}>
      <img alt={"Accenture"} loading={"lazy"} src={"images/accenture.png"} />
      <i className={"fa-solid fa-a fallback-icon"}></i>
      </div>
      <h2>Accenture</h2>
      <div className={"package"}>
                      ₹10 LPA Avg.
                  </div>
      <a className={"explore-btn"} href={"https://www.accenture.com/in-en/careers"} rel={"noopener noreferrer"} target={"_blank"}>
      
                      Explore
      
                      <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
      </a>
      </div>
      </div>
      {/* NO RESULT MESSAGE */}
      <div className={"no-results"} id={"noResults"}>
      <i className={"fa-solid fa-magnifying-glass"}></i>
      <h3>
                  No company found
              </h3>
      <p>
                  Try searching for another company.
              </p>
      </div>
      </section>
      {/* ================= CTA ================= */}
      <section className={"company-cta"}>
      <div>
      <span>
                  READY FOR YOUR DREAM COMPANY?
              </span>
      <h2>
                  Start Preparing Today.
              </h2>
      <p>
                  Practice coding, aptitude and interview questions
                  with PrepPro.
              </p>
      </div>
      <div className={"cta-buttons"}>
      <a className={"cta-primary"} href={"coding.html"}>
                  Start Coding
                  <i className={"fa-solid fa-code"}></i>
      </a>
      <a className={"cta-secondary"} href={"mock-tests.html"}>
                  Take Mock Test
                  <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      </div>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      {/* BRAND */}
      <div className={"footer-column footer-brand"}>
      <a className={"footer-logo"} href={"index.html"}>
      <i className={"fa-solid fa-crown"}></i>
      
                      PrepPro
      
                  </a>
      <p>
      
                      Your trusted placement preparation partner.
                      Learn, Practice, Improve and Get Placed.
      
                  </p>
      </div>
      {/* QUICK LINKS */}
      <div className={"footer-column"}>
      <h3>
                      Quick Links
                  </h3>
      <ul>
      <li>
      <a href={"index.html"}>Home</a>
      </li>
      <li>
      <a href={"about.html"}>About Us</a>
      </li>
      <li>
      <a href={"companies.html"}>Companies</a>
      </li>
      <li>
      <a href={"contact.html"}>Contact</a>
      </li>
      <li>
      <a href={"login.html"}>Login</a>
      </li>
      </ul>
      </div>
      {/* SERVICES */}
      <div className={"footer-column"}>
      <h3>
                      Services
                  </h3>
      <ul>
      <li>
      <a href={"coding.html"}>
                              Coding Practice
                          </a>
      </li>
      <li>
      <a href={"mock-tests.html"}>
                              Mock Tests
                          </a>
      </li>
      <li>
      <a href={"resume.html"}>
                              Resume Builder
                          </a>
      </li>
      <li>
      <a href={"interview.html"}>
                              Interview Preparation
                          </a>
      </li>
      <li>
      <a href={"career.html"}>
                              Career Guidance
                          </a>
      </li>
      </ul>
      </div>
      {/* SOCIAL */}
      <div className={"footer-column"}>
      <h3>
                      Follow Us
                  </h3>
      <p className={"follow-text"}>
                      Follow PrepPro for latest placement updates.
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
      <a aria-label={"X"} href={"#"}>
      <i className={"fa-brands fa-x-twitter"}></i>
      </a>
      <a aria-label={"YouTube"} href={"#"}>
      <i className={"fab fa-youtube"}></i>
      </a>
      </div>
      </div>
      </div>
      <div className={"copyright"}>
      
              © 2026 PrepPro | All Rights Reserved.
      
          </div>
      </footer>
      {/* JAVASCRIPT */}
    </>
  );
}
