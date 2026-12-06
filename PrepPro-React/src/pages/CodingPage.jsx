import React from 'react';

export default function CodingPage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header className={"navbar"}>
      <div className={"nav-container"}>
      <a className={"logo"} href={"index.html"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
                  PrepPro
              </a>
      <nav className={"main-nav"}>
      <a href={"index.html"}>Home</a>
      <a href={"dashboard.html"}>Dashboard</a>
      <a href={"aptitude.html"}>Aptitude</a>
      <a className={"active"} href={"coding.html"}>Coding</a>
      <a href={"companies.html"}>Companies</a>
      <a href={"resume.html"}>Resume</a>
      <a href={"mock-tests.html"}>Mock Tests</a>
      <a href={"about.html"}>About</a>
      <a href={"contact.html"}>Contact</a>
      </nav>
      <div className={"nav-buttons"}>
      <a className={"login-btn"} href={"login.html"}>
                      Login
                  </a>
      <a className={"signup-btn"} href={"signup.html"}>
                      Sign Up
                  </a>
      </div>
      <button aria-expanded={"false"} aria-label={"Open navigation menu"} className={"menu-btn"} id={"menuBtn"} type={"button"}>
      <i className={"fa-solid fa-bars"}></i>
      </button>
      </div>
      </header>
      <main>
      {/* ================= HERO ================= */}
      <section className={"coding-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-code"}></i>
                  Engineering Coding Practice
              </span>
      <h1>
                  Master Coding.<br />
      <span>Crack Placements.</span>
      </h1>
      <p>
                  Practice programming problems in C, C++, Java and Python.
                  Improve your logic and prepare for technical interviews.
              </p>
      <div className={"hero-stats"}>
      <div>
      <strong>20+</strong>
      <span>Problems</span>
      </div>
      <div>
      <strong>4</strong>
      <span>Languages</span>
      </div>
      <div>
      <strong>Easy → Hard</strong>
      <span>Difficulty</span>
      </div>
      </div>
      </div>
      <div className={"hero-visual"}>
      <div className={"code-window"}>
      <div className={"window-top"}>
      <span></span>
      <span></span>
      <span></span>
      </div>
      <div className={"code-content"}>
      <p>
      <span className={"purple"}>public</span>
      <span className={"blue"}>class</span>
                          Main {'{' }
                      </p>
      <p className={"indent"}>
      <span className={"purple"}>public static void</span>
                          main(String[] args) {'{' }
                      </p>
      <p className={"indent2"}>
                          System.out.println(
                          <span className={"green"}>
                              "Hello PrepPro!"
                          </span>
                          );
                      </p>
      <p className={"indent"}>{'}' }</p>
      <p>{'}' }</p>
      </div>
      </div>
      </div>
      </section>
      {/* ================= SEARCH ================= */}
      <section className={"practice-section"}>
      <div className={"section-heading"}>
      <span>CODING LIBRARY</span>
      <h2>Choose A Problem &amp; Start Practicing</h2>
      <p>
                  Select a problem, choose your preferred programming
                  language and start solving.
              </p>
      </div>
      <div className={"search-area"}>
      <div className={"search-box"}>
      <i className={"fa-solid fa-magnifying-glass"}></i>
      <label className={"sr-only"} htmlFor={"searchInput"}>Search coding problems</label>
      <input id={"searchInput"} placeholder={"Search coding problem..."} type={"text"} />
      </div>
      <label className={"sr-only"} htmlFor={"difficultyFilter"}>Filter by difficulty</label>
      <select id={"difficultyFilter"}>
      <option value={"all"}>
                      All Difficulty
                  </option>
      <option value={"Easy"}>
                      Easy
                  </option>
      <option value={"Medium"}>
                      Medium
                  </option>
      <option value={"Hard"}>
                      Hard
                  </option>
      </select>
      </div>
      {/* ================= QUESTIONS ================= */}
      <div className={"questions-grid"} id={"questionsGrid"}></div>
      </section>
      </main>
      {/* ================= SOLVER MODAL ================= */}
      <div aria-labelledby={"solverTitle"} aria-modal={"true"} className={"solver-overlay"} id={"solverOverlay"} role={"dialog"}>
      <div className={"solver-box"}>
      <button aria-label={"Close code editor"} className={"close-btn"} id={"closeSolver"} type={"button"}>
      <i className={"fa-solid fa-xmark"}></i>
      </button>
      <div className={"solver-header"}>
      <span id={"solverDifficulty"}>
                      Easy
                  </span>
      <h2 id={"solverTitle"}>
                      Problem Title
                  </h2>
      <p id={"solverDescription"}>
                      Problem description
                  </p>
      </div>
      {/* LANGUAGE */}
      <div className={"language-section"}>
      <label>
                      Select Programming Language
                  </label>
      <div className={"language-buttons"}>
      <button className={"language-btn active"} data-language={"java"} type={"button"}>
      <i className={"fa-brands fa-java"}></i>
                          Java
                      </button>
      <button className={"language-btn"} data-language={"c"} type={"button"}>
      <i className={"fa-solid fa-c"}></i>
                          C
                      </button>
      <button className={"language-btn"} data-language={"cpp"} type={"button"}>
      <i className={"fa-solid fa-code"}></i>
                          C++
                      </button>
      <button className={"language-btn"} data-language={"python"} type={"button"}>
      <i className={"fa-brands fa-python"}></i>
                          Python
                      </button>
      </div>
      </div>
      {/* CODE EDITOR */}
      <div className={"editor-container"}>
      <div className={"editor-top"}>
      <span>
      <i className={"fa-solid fa-code"}></i>
                          Your Solution
                      </span>
      <span id={"currentLanguage"}>
                          Java
                      </span>
      </div>
      <label className={"sr-only"} htmlFor={"codeEditor"}>Code editor</label>
      <textarea id={"codeEditor"}></textarea>
      </div>
      {/* ACTIONS */}
      <div className={"solver-actions"}>
      <button className={"run-btn"} id={"runCode"} type={"button"}>
      <i className={"fa-solid fa-play"}></i>
                      Run Code
                  </button>
      <button className={"reset-btn"} id={"resetCode"} type={"button"}>
      <i className={"fa-solid fa-rotate-left"}></i>
                      Reset
                  </button>
      </div>
      {/* OUTPUT */}
      <div className={"output-container"}>
      <div className={"output-header"}>
      <span>
      <i className={"fa-solid fa-terminal"}></i>
                          Output
                      </span>
      <button id={"clearOutput"} type={"button"}>
                          Clear
                      </button>
      </div>
      <pre id={"output"}>
      Run your code to see the output...
                  </pre>
      </div>
      {/* NAVIGATION */}
      <div className={"question-navigation"}>
      <button id={"previousQuestion"} type={"button"}>
      <i className={"fa-solid fa-arrow-left"}></i>
                      Previous
                  </button>
      <span id={"questionNumber"}>
                      Question 1 / 20
                  </span>
      <button id={"nextQuestion"} type={"button"}>
                      Next
                      <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      </div>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      <div className={"footer-column"}>
      <h2>
      <i className={"fa-solid fa-crown"}></i>
                      PrepPro
                  </h2>
      <p>
                      Your trusted placement preparation partner.
                      Learn, Practice, Improve and Get Placed.
                  </p>
      </div>
      <div className={"footer-column"}>
      <h3>Quick Links</h3>
      <a href={"index.html"}>Home</a>
      <a href={"about.html"}>About Us</a>
      <a href={"companies.html"}>Companies</a>
      <a href={"contact.html"}>Contact</a>
      </div>
      <div className={"footer-column"}>
      <h3>Practice</h3>
      <a href={"coding.html"}>Coding Practice</a>
      <a href={"aptitude.html"}>Aptitude</a>
      <a href={"mock-tests.html"}>Mock Tests</a>
      <a href={"resume.html"}>Resume Builder</a>
      </div>
      <div className={"footer-column"}>
      <h3>Follow Us</h3>
      <div className={"social-icons"}>
      <a href={"#"}>
      <i className={"fab fa-facebook-f"}></i>
      </a>
      <a href={"#"}>
      <i className={"fab fa-instagram"}></i>
      </a>
      <a href={"#"}>
      <i className={"fab fa-linkedin-in"}></i>
      </a>
      <a href={"#"}>
      <i className={"fa-brands fa-x-twitter"}></i>
      </a>
      </div>
      </div>
      </div>
      <div className={"copyright"}>
              © 2026 PrepPro | All Rights Reserved.
          </div>
      </footer>
    </>
  );
}
