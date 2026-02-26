"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, BookOpen, FileText, GraduationCap, Users, ChevronDown, ChevronRight } from 'lucide-react';
import styles from '@/styles/Layout.module.css';
import '../globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isStudentsOpen, setIsStudentsOpen] = useState(false);

  useEffect(() => {
    if (!pathname.startsWith('/students')) {
      setIsStudentsOpen(false);
    } else {
      setIsStudentsOpen(true);
    }
  }, [pathname]);

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <title>Multimedia Analytics Group</title>
        <link rel="icon" href="/favicon.ico" /> 
      </head>
      <body>
        <div className={styles.container}>
          <nav className={styles.sidebar}>
            <div className={styles.logoSection}>
              <div className={styles.logo}>Multimedia Analytics Group</div>
              <span className={styles.dept}>Department of Electrical and Electronic Engineering</span>
            </div>

            <ul className={styles.navLinks}>
              <li>
                <Link href="/" className={pathname === '/' ? styles.active : ''}>
                  <Home size={20} /> Home
                </Link>
              </li>
              <li>
                <Link href="/research" className={pathname === '/research' ? styles.active : ''}>
                  <BookOpen size={20} /> Research
                </Link>
              </li>
              <li>
                <Link href="/publications" className={pathname === '/publications' ? styles.active : ''}>
                  <FileText size={20} /> Publications
                </Link>
              </li>
              <li>
                <Link href="/teaching" className={pathname === '/teaching' ? styles.active : ''}>
                  <GraduationCap size={20} /> Teaching
                </Link>
              </li>
              
              <li>
                <div 
                  className={`${styles.navItem} ${pathname.startsWith('/students') ? styles.active : ''}`} 
                  onClick={() => setIsStudentsOpen(!isStudentsOpen)}
                >
                  <div className={styles.linkContent}>
                    <Users size={20} /> Students
                  </div>
                  {isStudentsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </div>

                {isStudentsOpen && (
                  <ul className={styles.subMenu}>
                    <li>
                      <Link href="/students#phd" className={pathname === '/students' ? styles.subActive : ''}>
                        PhD Students
                      </Link>
                    </li>
                    <li>
                      <Link href="/students#masters">Master's Students</Link>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </nav>

          <main className={styles.content}>{children}</main>
        </div>
      </body>
    </html>
  );
}