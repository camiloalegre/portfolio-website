'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, FileText } from 'lucide-react';
import ResumeModal from './ResumeModal';
import styles from '../../styles/navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '/#about' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Education', href: '/#education' },
    { label: 'Certifications', href: '/#certifications' },
    { label: 'Contact', href: '/#contact' },
  ];

  const handleNavClick = (item) => {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: 'click_nav_link',
      link_text: item.label,
      link_url: item.href,
      link_location: 'navbar',
    });
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.navContainer}`}>
          <Link
            href="/#hero"
            className={styles.brand}
            onClick={() => {
              window.dataLayer = window.dataLayer || [];

              window.dataLayer.push({
                event: 'click_back_to_top',
                link_text: 'Camilo Alegre',
                link_url: '/#hero',
                link_location: 'navbar_brand',
              });
            }}
          >
            <div className={styles.brandDot} />
            <span className={styles.brandName}>Camilo Alegre</span>
            <span className={styles.brandTitle}>Data Portfolio</span>
          </Link>

          <nav>
            <ul className={styles.navLinks}>
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    onClick={() => handleNavClick(item)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.navActions}>
            <button
              onClick={() => setResumeModalOpen(true)}
              className={styles.resumeBtn}
              aria-label="View or download resume"
            >
              <FileText size={15} />
              <span>Resume</span>
            </button>

            <button
              className={styles.menuToggle}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={styles.mobileMenu}>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={styles.mobileNavLink}
                onClick={() => {
                  handleNavClick(item);
                  setMobileMenuOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </>
  );
}
