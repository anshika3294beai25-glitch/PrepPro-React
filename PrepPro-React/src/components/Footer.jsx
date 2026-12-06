import React from 'react';

export default function Footer() {
  return (
    <>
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
