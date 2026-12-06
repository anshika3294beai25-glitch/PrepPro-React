import React from 'react';

export default function InterviewPage() {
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
      <a className={"nav-link"} href={"companies.html"}>
                      Companies
                  </a>
      <a className={"nav-link"} href={"resume.html"}>
                      Resume
                  </a>
      <a className={"nav-link"} href={"mock-tests.html"}>
                      Mock Tests
                  </a>
      <a className={"nav-link active"} href={"interview.html"}>
                      Interview
                  </a>
      <a className={"nav-link"} href={"about.html"}>
                      About
                  </a>
      <a className={"nav-link"} href={"contact.html"}>
                      Contact
                  </a>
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
      <section className={"interview-hero"}>
      <div className={"hero-content"}>
      <span className={"hero-badge"}>
      <i className={"fa-solid fa-comments"}></i>
                  Interview Preparation
              </span>
      <h1>
                  Crack Your
                  <span>Technical Interview</span>
                  With Confidence
              </h1>
      <p>
                  Practice technical questions, HR questions and
                  frequently asked interview concepts from leading
                  engineering companies.
              </p>
      <div className={"hero-buttons"}>
      <a className={"primary-btn"} href={"#questions"}>
                      Start Practicing
                      <i className={"fa-solid fa-arrow-right"}></i>
      </a>
      <a className={"secondary-btn"} href={"#tips"}>
                      Interview Tips
                      <i className={"fa-solid fa-lightbulb"}></i>
      </a>
      </div>
      </div>
      <div className={"hero-card"}>
      <div className={"interview-icon"}>
      <i className={"fa-solid fa-user-tie"}></i>
      </div>
      <h3>
                  Are You Interview Ready?
              </h3>
      <p>
                  Test your knowledge and improve your confidence
                  before facing the real interview.
              </p>
      <div className={"hero-stats"}>
      <div>
      <strong>100+</strong>
      <span>Questions</span>
      </div>
      <div>
      <strong>9</strong>
      <span>Subjects</span>
      </div>
      <div>
      <strong>24/7</strong>
      <span>Practice</span>
      </div>
      </div>
      </div>
      </section>
      {/* ================= CATEGORIES ================= */}
      <section className={"categories-section"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  INTERVIEW DOMAINS
              </span>
      <h2>
                  Prepare For Every Technical Round
              </h2>
      <p>
                  Select a subject and practice the questions
                  commonly asked in engineering interviews.
              </p>
      </div>
      <div className={"category-grid"}>
      <button className={"category-card active"} data-category={"all"} type={"button"}>
      <i className={"fa-solid fa-layer-group"}></i>
      <span>All</span>
      </button>
      <button className={"category-card"} data-category={"java"} type={"button"}>
      <i className={"fa-brands fa-java"}></i>
      <span>Java</span>
      </button>
      <button className={"category-card"} data-category={"python"} type={"button"}>
      <i className={"fa-brands fa-python"}></i>
      <span>Python</span>
      </button>
      <button className={"category-card"} data-category={"cpp"} type={"button"}>
      <i className={"fa-solid fa-code"}></i>
      <span>C / C++</span>
      </button>
      <button className={"category-card"} data-category={"dbms"} type={"button"}>
      <i className={"fa-solid fa-database"}></i>
      <span>DBMS</span>
      </button>
      <button className={"category-card"} data-category={"oops"} type={"button"}>
      <i className={"fa-solid fa-cubes"}></i>
      <span>OOPs</span>
      </button>
      <button className={"category-card"} data-category={"os"} type={"button"}>
      <i className={"fa-solid fa-desktop"}></i>
      <span>Operating Systems</span>
      </button>
      <button className={"category-card"} data-category={"cn"} type={"button"}>
      <i className={"fa-solid fa-network-wired"}></i>
      <span>Computer Networks</span>
      </button>
      <button className={"category-card"} data-category={"aiml"} type={"button"}>
      <i className={"fa-solid fa-brain"}></i>
      <span>AI / ML</span>
      </button>
      <button className={"category-card"} data-category={"hr"} type={"button"}>
      <i className={"fa-solid fa-user-tie"}></i>
      <span>HR</span>
      </button>
      </div>
      </section>
      {/* ================= SEARCH ================= */}
      <section className={"search-section"}>
      <div className={"search-container"}>
      <i className={"fa-solid fa-magnifying-glass"}></i>
      <label className={"sr-only"} htmlFor={"questionSearch"}>Search interview questions</label>
      <input id={"questionSearch"} placeholder={"Search interview questions..."} type={"text"} />
      <button id={"clearSearch"} type={"button"}>
                  Clear
              </button>
      </div>
      </section>
      {/* ================= QUESTIONS ================= */}
      <section className={"questions-section"} id={"questions"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  PRACTICE QUESTIONS
              </span>
      <h2>
                  Frequently Asked Interview Questions
              </h2>
      <p>
                  Click "Show Answer" to reveal the explanation.
              </p>
      </div>
      <div className={"questions-container"} id={"questionsContainer"}>
      {/* QUESTION 1 */}
      <article className={"question-card"} data-category={"java"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q1
                      </span>
      <span className={"question-tag"}>
                          Java
                      </span>
      </div>
      <h3>
                      What is the difference between JDK, JRE and JVM?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          JVM executes Java bytecode. JRE provides the
                          JVM along with libraries required to run Java
                          applications. JDK contains the JRE plus
                          development tools such as the compiler.
                      </p>
      </div>
      </article>
      {/* QUESTION 2 */}
      <article className={"question-card"} data-category={"java"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q2
                      </span>
      <span className={"question-tag"}>
                          Java
                      </span>
      </div>
      <h3>
                      What is method overloading in Java?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          Method overloading occurs when multiple methods
                          have the same name but different parameter lists.
                          It is an example of compile-time polymorphism.
                      </p>
      </div>
      </article>
      {/* QUESTION 3 */}
      <article className={"question-card"} data-category={"python"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q3
                      </span>
      <span className={"question-tag"}>
                          Python
                      </span>
      </div>
      <h3>
                      What is the difference between a list and a tuple?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          Lists are mutable, meaning their elements can
                          be changed after creation. Tuples are immutable
                          and generally used when the data should not
                          change.
                      </p>
      </div>
      </article>
      {/* QUESTION 4 */}
      <article className={"question-card"} data-category={"cpp"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q4
                      </span>
      <span className={"question-tag"}>
                          C / C++
                      </span>
      </div>
      <h3>
                      What is a pointer in C?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          A pointer is a variable that stores the memory
                          address of another variable.
                      </p>
      </div>
      </article>
      {/* QUESTION 5 */}
      <article className={"question-card"} data-category={"dbms"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q5
                      </span>
      <span className={"question-tag"}>
                          DBMS
                      </span>
      </div>
      <h3>
                      What is normalization in DBMS?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          Normalization is the process of organizing
                          database tables to reduce data redundancy and
                          improve data integrity.
                      </p>
      </div>
      </article>
      {/* QUESTION 6 */}
      <article className={"question-card"} data-category={"oops"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q6
                      </span>
      <span className={"question-tag"}>
                          OOPs
                      </span>
      </div>
      <h3>
                      What are the four major principles of OOP?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          The four major principles are encapsulation,
                          inheritance, polymorphism and abstraction.
                      </p>
      </div>
      </article>
      {/* QUESTION 7 */}
      <article className={"question-card"} data-category={"os"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q7
                      </span>
      <span className={"question-tag"}>
                          Operating Systems
                      </span>
      </div>
      <h3>
                      What is a process?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          A process is a program that is currently being
                          executed. It contains its own execution state
                          and allocated resources.
                      </p>
      </div>
      </article>
      {/* QUESTION 8 */}
      <article className={"question-card"} data-category={"cn"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q8
                      </span>
      <span className={"question-tag"}>
                          Computer Networks
                      </span>
      </div>
      <h3>
                      What is the difference between TCP and UDP?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          TCP is connection-oriented and provides reliable
                          delivery. UDP is connectionless and generally
                          provides faster communication without guaranteed
                          delivery.
                      </p>
      </div>
      </article>
      {/* QUESTION 9 */}
      <article className={"question-card"} data-category={"aiml"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q9
                      </span>
      <span className={"question-tag"}>
                          AI / ML
                      </span>
      </div>
      <h3>
                      What is supervised learning?
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          Supervised learning uses labeled training data
                          to learn a relationship between input features
                          and target outputs.
                      </p>
      </div>
      </article>
      {/* QUESTION 10 */}
      <article className={"question-card"} data-category={"hr"}>
      <div className={"question-top"}>
      <span className={"question-number"}>
                          Q10
                      </span>
      <span className={"question-tag"}>
                          HR
                      </span>
      </div>
      <h3>
                      Tell me about yourself.
                  </h3>
      <button aria-expanded={"false"} className={"answer-btn"} type={"button"}>
                      Show Answer
                      <i className={"fa-solid fa-chevron-down"}></i>
      </button>
      <div className={"answer"}>
      <p>
                          Give a short professional introduction covering
                          your education, relevant technical skills,
                          projects, achievements and career goals.
                          Avoid giving unnecessary personal details.
                      </p>
      </div>
      </article>
      </div>
      <div className={"no-results"} id={"noResults"}>
      <i className={"fa-solid fa-face-frown"}></i>
      <h3>
                  No questions found
              </h3>
      <p>
                  Try another keyword or select a different category.
              </p>
      </div>
      </section>
      {/* ================= INTERVIEW TIPS ================= */}
      <section className={"tips-section"} id={"tips"}>
      <div className={"section-heading"}>
      <span className={"section-label"}>
                  INTERVIEW TIPS
              </span>
      <h2>
                  How To Perform Better In Interviews
              </h2>
      </div>
      <div className={"tips-grid"}>
      <div className={"tip-card"}>
      <div className={"tip-icon"}>
      <i className={"fa-solid fa-book-open"}></i>
      </div>
      <h3>
                      Know Your Fundamentals
                  </h3>
      <p>
                      Revise programming, DBMS, OOPs, operating systems
                      and computer networks before the interview.
                  </p>
      </div>
      <div className={"tip-card"}>
      <div className={"tip-icon"}>
      <i className={"fa-solid fa-code"}></i>
      </div>
      <h3>
                      Practice Coding
                  </h3>
      <p>
                      Solve coding problems regularly and understand
                      the logic instead of memorizing solutions.
                  </p>
      </div>
      <div className={"tip-card"}>
      <div className={"tip-icon"}>
      <i className={"fa-solid fa-microphone"}></i>
      </div>
      <h3>
                      Communicate Clearly
                  </h3>
      <p>
                      Explain your approach step by step and don't be
                      afraid to ask for clarification.
                  </p>
      </div>
      <div className={"tip-card"}>
      <div className={"tip-icon"}>
      <i className={"fa-solid fa-file-circle-check"}></i>
      </div>
      <h3>
                      Know Your Resume
                  </h3>
      <p>
                      Be prepared to explain every skill, project and
                      achievement mentioned on your resume.
                  </p>
      </div>
      </div>
      </section>
      {/* ================= CTA ================= */}
      <section className={"interview-cta"}>
      <div>
      <span>
                  READY FOR YOUR NEXT INTERVIEW?
              </span>
      <h2>
                  Practice Today. Interview With Confidence.
              </h2>
      <p>
                  Strengthen your technical knowledge and become
                  placement ready with PrepPro.
              </p>
      </div>
      <div className={"cta-buttons"}>
      <a className={"cta-primary"} href={"coding.html"}>
      
                  Practice Coding
                  <i className={"fa-solid fa-code"}></i>
      </a>
      <a className={"cta-secondary"} href={"mock-tests.html"}>
      
                  Take Mock Test
                  <i className={"fa-solid fa-file-circle-check"}></i>
      </a>
      </div>
      </section>
      </main>
      {/* ================= FOOTER ================= */}
      <footer>
      <div className={"footer-container"}>
      <div className={"footer-column footer-brand"}>
      <a className={"footer-logo"} href={"index.html"}>
      <i className={"fa-solid fa-graduation-cap"}></i>
                      PrepPro
      
                  </a>
      <p>
                      Your trusted placement preparation partner.
                      Learn, Practice, Improve and Get Placed.
                  </p>
      </div>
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
      <a href={"contact.html"}>Contact</a>
      </li>
      <li>
      <a href={"login.html"}>Login</a>
      </li>
      <li>
      <a href={"signup.html"}>Sign Up</a>
      </li>
      </ul>
      </div>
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
      <a href={"aptitude.html"}>
                              Aptitude Practice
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
      <a href={"career.html"}>
                              Career Guidance
                          </a>
      </li>
      </ul>
      </div>
      <div className={"footer-column"}>
      <h3>
                      Interview
                  </h3>
      <ul>
      <li>
      <a href={"#questions"}>
                              Technical Questions
                          </a>
      </li>
      <li>
      <a href={"#tips"}>
                              Interview Tips
                          </a>
      </li>
      <li>
      <a href={"companies.html"}>
                              Company Preparation
                          </a>
      </li>
      <li>
      <a href={"dashboard.html"}>
                              Track Progress
                          </a>
      </li>
      </ul>
      </div>
      </div>
      <div className={"copyright"}>
      
              © 2026 PrepPro | All Rights Reserved.
      
          </div>
      </footer>
    </>
  );
}
