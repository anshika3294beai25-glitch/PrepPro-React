import React, { useEffect } from 'react';
import { AppProvider } from './context/AppContext.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import AptitudePage from './pages/AptitudePage.jsx';
import CodingPage from './pages/CodingPage.jsx';
import CompaniesPage from './pages/CompaniesPage.jsx';
import ResumePage from './pages/ResumePage.jsx';
import MockTestsPage from './pages/MockTestsPage.jsx';
import InterviewPage from './pages/InterviewPage.jsx';
import ResourcesPage from './pages/ResourcesPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import CareerPage from './pages/CareerPage.jsx';
import LogoutPage from './pages/LogoutPage.jsx';
import './styles/common.css';

const pageComponents = {
  'index.html': HomePage,
  'login.html': LoginPage,
  'signup.html': SignupPage,
  'dashboard.html': DashboardPage,
  'aptitude.html': AptitudePage,
  'coding.html': CodingPage,
  'companies.html': CompaniesPage,
  'resume.html': ResumePage,
  'mock-tests.html': MockTestsPage,
  'interview.html': InterviewPage,
  'resources.html': ResourcesPage,
  'about.html': AboutPage,
  'contact.html': ContactPage,
  'career.html': CareerPage,
  'logout.html': LogoutPage,
};

const legacyScripts = import.meta.glob('./legacy/*.js', { query: '?raw', import: 'default', eager: true });
const pageStyles = import.meta.glob('./styles/*.css');
const pageCss = {
  'index.html': './styles/style.css', 'login.html': './styles/login.css',
  'signup.html': './styles/signup.css', 'dashboard.html': './styles/dashboard.css',
  'aptitude.html': './styles/aptitude.css', 'coding.html': './styles/coding.css',
  'companies.html': './styles/companies.css', 'resume.html': './styles/resume.css',
  'mock-tests.html': './styles/mock-tests.css', 'interview.html': './styles/interview.css',
  'resources.html': './styles/resources.css', 'about.html': './styles/about.css',
  'contact.html': './styles/contact.css', 'career.html': './styles/career.css',
  'logout.html': './styles/logout.css'
};
const pageScripts = {
  'index.html': ['common.js', 'script.js'], 'login.html': ['common.js', 'login.js'],
  'signup.html': ['common.js', 'signup.js'], 'dashboard.html': ['common.js', 'dashboard.js'],
  'aptitude.html': ['common.js', 'aptitude.js'], 'coding.html': ['common.js', 'coding.js'],
  'companies.html': ['common.js', 'companies.js'], 'resume.html': ['common.js', 'resume.js'],
  'mock-tests.html': ['common.js', 'mock-tests.js'], 'interview.html': ['common.js', 'interview.js'],
  'resources.html': ['common.js', 'resources.js'], 'about.html': ['common.js', 'about.js'],
  'contact.html': ['common.js', 'contact.js'], 'career.html': ['common.js', 'career.js'],
  'logout.html': ['common.js', 'logout.js']
};

export default function App() {
  const requestedPage = window.location.pathname.split('/').pop() || 'index.html';
  const page = pageComponents[requestedPage] ? requestedPage : 'index.html';
  const PageComponent = pageComponents[page];

  useEffect(() => {
    let cancelled = false;
    const loadPageResources = async () => {
      const cssFiles = [pageCss[page], ...(page === 'index.html' ? ['./styles/react-concepts.css'] : [])].filter(Boolean);
      await Promise.all(cssFiles.map((file) => pageStyles[file]?.()));
      if (cancelled) return;
      for (const file of (pageScripts[page] || [])) {
        const source = legacyScripts[`./legacy/${file}`];
        if (cancelled || !source) return;
        const script = document.createElement('script');
        script.dataset.prepproLegacy = file;
        script.text = source;
        document.body.appendChild(script);
      }
      if (!cancelled) document.dispatchEvent(new Event('DOMContentLoaded'));
    };
    loadPageResources().catch((error) => console.error('PrepPro page initialization failed:', error));
    return () => {
      cancelled = true;
      document.querySelectorAll('script[data-preppro-legacy]').forEach((script) => script.remove());
    };
  }, [page]);

  return (
    <AppProvider>
      <div className="page-content"><PageComponent /></div>
      {page === 'index.html' && <Footer />}
    </AppProvider>
  );
}
