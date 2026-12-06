import React from 'react';

export default function AptitudePage() {
  return (
    <>
      
      {/* ================= NAVBAR ================= */}
      <header className={"navbar"}>
      <div className={"nav-container"}>
      <a className={"logo"} href={"index.html"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
      <span>PrepPro</span>
      </a>
      <nav className={"main-nav"}>
      <a href={"index.html"}>Home</a>
      <a href={"dashboard.html"}>Dashboard</a>
      <a className={"active"} href={"aptitude.html"}>Aptitude</a>
      <a href={"coding.html"}>Coding</a>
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
      <section className={"quiz-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-brain"}></i>
                  Engineering Quiz Hub
              </span>
      <h1>
                  Test Your
                  <span>Engineering Knowledge</span>
      </h1>
      <p>
                  Practice programming languages, core computer science
                  subjects, aptitude and technical concepts designed
                  especially for engineering students.
              </p>
      <div className={"hero-stats"}>
      <div className={"hero-stat"}>
      <strong>15+</strong>
      <span>Subjects</span>
      </div>
      <div className={"hero-stat"}>
      <strong>150+</strong>
      <span>Questions</span>
      </div>
      <div className={"hero-stat"}>
      <strong>MCQ</strong>
      <span>Practice</span>
      </div>
      </div>
      </div>
      <div className={"hero-visual"}>
      <div className={"brain-circle"}>
      <i className={"fa-solid fa-brain"}></i>
      </div>
      <div className={"floating-tech tech-one"}>
      <i className={"fa-solid fa-code"}></i>
                  Programming
              </div>
      <div className={"floating-tech tech-two"}>
      <i className={"fa-solid fa-database"}></i>
                  DBMS
              </div>
      <div className={"floating-tech tech-three"}>
      <i className={"fa-solid fa-microchip"}></i>
                  Core CS
              </div>
      </div>
      </section>
      {/* ================= SUBJECT SECTION ================= */}
      <section className={"subjects-section"} id={"subjects"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  CHOOSE YOUR SUBJECT
              </span>
      <h2>
                  Engineering Quiz Categories
              </h2>
      <p>
                  Select a subject and start practicing instantly.
              </p>
      </div>
      {/* SEARCH */}
      <div className={"subject-search"}>
      <i className={"fa-solid fa-magnifying-glass"}></i>
      <label className={"sr-only"} htmlFor={"subjectSearch"}>Search aptitude subjects</label>
      <input id={"subjectSearch"} placeholder={"Search subject..."} type={"text"} />
      </div>
      {/* SUBJECT GRID */}
      <div className={"subject-grid"} id={"subjectGrid"}>
      {/* C */}
      <div className={"subject-card"} data-subject={"C Programming"}>
      <div className={"subject-icon blue"}>
      <i className={"fa-solid fa-c"}></i>
      </div>
      <h3>C Programming</h3>
      <p>
                      Variables, loops, arrays, pointers,
                      functions and memory.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"c"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* JAVA */}
      <div className={"subject-card"} data-subject={"Java"}>
      <div className={"subject-icon orange"}>
      <i className={"fa-brands fa-java"}></i>
      </div>
      <h3>Java</h3>
      <p>
                      OOPs, classes, inheritance, strings,
                      arrays and exceptions.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"java"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* PYTHON */}
      <div className={"subject-card"} data-subject={"Python"}>
      <div className={"subject-icon yellow"}>
      <i className={"fa-brands fa-python"}></i>
      </div>
      <h3>Python</h3>
      <p>
                      Syntax, lists, tuples, dictionaries,
                      functions and OOP.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"python"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* HTML CSS JS */}
      <div className={"subject-card"} data-subject={"Web Development"}>
      <div className={"subject-icon purple"}>
      <i className={"fa-brands fa-html5"}></i>
      </div>
      <h3>HTML / CSS / JS</h3>
      <p>
                      Web fundamentals, styling,
                      JavaScript and DOM.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"web"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* DBMS */}
      <div className={"subject-card"} data-subject={"DBMS"}>
      <div className={"subject-icon green"}>
      <i className={"fa-solid fa-database"}></i>
      </div>
      <h3>DBMS</h3>
      <p>
                      SQL, normalization, keys,
                      transactions and indexing.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"dbms"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* OS */}
      <div className={"subject-card"} data-subject={"Operating Systems"}>
      <div className={"subject-icon red"}>
      <i className={"fa-solid fa-server"}></i>
      </div>
      <h3>Operating Systems</h3>
      <p>
                      Processes, threads, scheduling,
                      memory and deadlocks.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"os"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* CN */}
      <div className={"subject-card"} data-subject={"Computer Networks"}>
      <div className={"subject-icon cyan"}>
      <i className={"fa-solid fa-network-wired"}></i>
      </div>
      <h3>Computer Networks</h3>
      <p>
                      OSI, TCP/IP, protocols,
                      routing and networking.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"cn"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* DSA */}
      <div className={"subject-card"} data-subject={"Data Structures"}>
      <div className={"subject-icon pink"}>
      <i className={"fa-solid fa-diagram-project"}></i>
      </div>
      <h3>Data Structures</h3>
      <p>
                      Arrays, stacks, queues,
                      linked lists, trees and graphs.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"dsa"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* OOPS */}
      <div className={"subject-card"} data-subject={"OOPs"}>
      <div className={"subject-icon indigo"}>
      <i className={"fa-solid fa-cubes"}></i>
      </div>
      <h3>OOPs</h3>
      <p>
                      Encapsulation, abstraction,
                      inheritance and polymorphism.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"oops"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* AI ML */}
      <div className={"subject-card"} data-subject={"AI & ML"}>
      <div className={"subject-icon violet"}>
      <i className={"fa-solid fa-robot"}></i>
      </div>
      <h3>AI &amp; ML</h3>
      <p>
                      Machine learning, algorithms,
                      models and neural networks.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"aiml"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* DISCRETE */}
      <div className={"subject-card"} data-subject={"Discrete Mathematics"}>
      <div className={"subject-icon teal"}>
      <i className={"fa-solid fa-calculator"}></i>
      </div>
      <h3>Discrete Mathematics</h3>
      <p>
                      Sets, relations, functions,
                      graphs and combinatorics.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"discrete"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* COMPUTER ARCHITECTURE */}
      <div className={"subject-card"} data-subject={"Computer Architecture"}>
      <div className={"subject-icon slate"}>
      <i className={"fa-solid fa-microchip"}></i>
      </div>
      <h3>Computer Architecture</h3>
      <p>
                      CPU, memory, registers,
                      cache and instruction sets.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"architecture"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* SOFTWARE ENGINEERING */}
      <div className={"subject-card"} data-subject={"Software Engineering"}>
      <div className={"subject-icon emerald"}>
      <i className={"fa-solid fa-gears"}></i>
      </div>
      <h3>Software Engineering</h3>
      <p>
                      SDLC, Agile, testing,
                      requirements and models.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"se"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* APTITUDE */}
      <div className={"subject-card"} data-subject={"Quantitative Aptitude"}>
      <div className={"subject-icon gold"}>
      <i className={"fa-solid fa-percent"}></i>
      </div>
      <h3>Quantitative Aptitude</h3>
      <p>
                      Percentages, profit &amp; loss,
                      averages, ratios and numbers.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"aptitude"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      {/* LOGICAL */}
      <div className={"subject-card"} data-subject={"Logical Reasoning"}>
      <div className={"subject-icon rose"}>
      <i className={"fa-solid fa-puzzle-piece"}></i>
      </div>
      <h3>Logical Reasoning</h3>
      <p>
                      Series, coding-decoding,
                      puzzles and logical patterns.
                  </p>
      <div className={"card-bottom"}>
      <span>
      <i className={"fa-solid fa-circle-question"}></i>
                          10 Questions
                      </span>
      <button className={"start-btn"} data-quiz={"logical"} type={"button"}>
                          Start Quiz
                          <i className={"fa-solid fa-arrow-right"}></i>
      </button>
      </div>
      </div>
      </div>
      <div className={"no-results"} id={"noResults"}>
      <i className={"fa-solid fa-face-frown"}></i>
      <h3>No subject found</h3>
      <p>Try searching for another subject.</p>
      </div>
      </section>
      {/* ================= QUIZ AREA ================= */}
      <section className={"quiz-section"} id={"quizSection"}>
      <div className={"quiz-container"}>
      {/* QUIZ HEADER */}
      <div className={"quiz-header"}>
      <div>
      <span className={"quiz-label"}>
                          CURRENT QUIZ
                      </span>
      <h2 id={"quizTitle"}>
                          C Programming
                      </h2>
      </div>
      <div className={"timer"}>
      <i className={"fa-regular fa-clock"}></i>
      <span id={"timer"}>
                          60
                      </span>
      
                      sec
      
                  </div>
      </div>
      {/* PROGRESS */}
      <div className={"progress-area"}>
      <div className={"progress-info"}>
      <span>
                          Question
                          <strong id={"currentQuestion"}>
                              1
                          </strong>
                          of
                          <strong id={"totalQuestions"}>
                              10
                          </strong>
      </span>
      <span id={"progressPercent"}>
                          10%
                      </span>
      </div>
      <div className={"progress-bar"}>
      <div className={"progress-fill"} id={"progressFill"}>
      </div>
      </div>
      </div>
      {/* QUESTION */}
      <div className={"question-card"}>
      <span className={"question-number"} id={"questionNumber"}>
                      QUESTION 01
                  </span>
      <h3 id={"questionText"}>
                      Question will appear here
                  </h3>
      <div className={"options"} id={"options"}>
      </div>
      </div>
      {/* QUIZ CONTROLS */}
      <div className={"quiz-controls"}>
      <button className={"back-subject-btn"} id={"backSubjectBtn"} type={"button"}>
      <i className={"fa-solid fa-arrow-left"}></i>
      
                      Subjects
      
                  </button>
      <div className={"right-controls"}>
      <button className={"prev-btn"} id={"prevBtn"} type={"button"}>
      <i className={"fa-solid fa-chevron-left"}></i>
                          Previous
      
                      </button>
      <button className={"next-btn"} id={"nextBtn"} type={"button"}>
      
                          Next
                          <i className={"fa-solid fa-chevron-right"}></i>
      </button>
      </div>
      </div>
      </div>
      </section>
      {/* ================= RESULT ================= */}
      <section className={"result-section"} id={"resultSection"}>
      <div className={"result-card"}>
      <div className={"result-icon"}>
      <i className={"fa-solid fa-trophy"}></i>
      </div>
      <span className={"result-label"}>
                  QUIZ COMPLETED
              </span>
      <h2>
                  Great Job!
              </h2>
      <p id={"resultMessage"}>
                  You completed the quiz.
              </p>
      <div className={"score-circle"}>
      <div>
      <strong id={"score"}>
                          0
                      </strong>
      <span>
                          / 10
                      </span>
      </div>
      </div>
      <div className={"result-stats"}>
      <div>
      <strong id={"correctAnswers"}>0</strong>
      <span>Correct</span>
      </div>
      <div>
      <strong id={"wrongAnswers"}>0</strong>
      <span>Wrong</span>
      </div>
      <div>
      <strong id={"accuracy"}>0%</strong>
      <span>Accuracy</span>
      </div>
      </div>
      <div className={"result-buttons"}>
      <button className={"restart-btn"} id={"restartBtn"} type={"button"}>
      <i className={"fa-solid fa-rotate-right"}></i>
                      Try Again
                  </button>
      <button className={"result-subject-btn"} id={"resultSubjectsBtn"} type={"button"}>
      <i className={"fa-solid fa-layer-group"}></i>
                      Choose Another
                  </button>
      </div>
      </div>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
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
      <div className={"footer-column"}>
      <h3>Services</h3>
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
                              Interview Questions
                          </a>
      </li>
      <li>
      <a href={"career.html"}>
                              Career Guidance
                          </a>
      </li>
      </ul>
      </div>
      <div className={"footer-column"}>
      <h3>Follow Us</h3>
      <p>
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
    </>
  );
}
