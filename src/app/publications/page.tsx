"use client";

import { useState, useEffect } from 'react';
import { publications, publicationsIntro } from '../../data/publications';
import styles from '@/styles/Home.module.css';
import { ExternalLink, Calendar, Search } from 'lucide-react';

export default function PublicationsPage() {
  const [filter, setFilter] = useState<'All' | 'Conference' | 'Journal'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [confDisplay, setConfDisplay] = useState(0);
  const [journalDisplay, setJournalDisplay] = useState(0);

  const confTotal = publications.filter(p => p.type === 'Conference').length;
  const journalTotal = publications.filter(p => p.type === 'Journal').length;

  useEffect(() => {
    let c = 0; let j = 0;
    const interval = setInterval(() => {
      let updated = false;
      if (c < confTotal) { c++; setConfDisplay(c); updated = true; }
      if (j < journalTotal) { j++; setJournalDisplay(j); updated = true; }
      if (!updated) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [confTotal, journalTotal]);

  const filteredPubs = publications.filter(pub => {
    const matchesFilter = filter === 'All' ? true : pub.type === filter;
    const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const radius = 24;
  const circumference = 2 * Math.PI * radius;

  const renderStatCircle = (current: number, total: number, label: string) => {
    const progress = total > 0 ? (current / total) * circumference : 0;
    return (
      <div className={styles.statItem}>
        <div className={styles.circleWrapper}>
          <svg width="60" height="60">
            <circle className={styles.circleBg} cx="30" cy="30" r={radius} />
            <circle 
              className={styles.circleFill} 
              cx="30" cy="30" r={radius} 
              style={{ 
                strokeDasharray: `${progress} ${circumference}`, 
                transition: 'stroke-dasharray 0.1s linear' 
              }}
            />
          </svg>
          <div className={styles.circleText}>{current}</div>
        </div>
        <span className={styles.statLabel}>{label}</span>
      </div>
    );
  };

  return (
    <section className={styles.container}>
      <h1 className={styles.sectionHeading}>Publications</h1>
      
      <div className={styles.pubHeaderFlex}>
        <div className={styles.introSearchColumn}>
          <p className={styles.researchIntro60}>{publicationsIntro}</p>
        </div>
        
        <div className={styles.statsContainer}>
          {renderStatCircle(confDisplay, confTotal, "CONFERENCE")}
          {renderStatCircle(journalDisplay, journalTotal, "JOURNAL")}
        </div>
      </div>


      <div className={styles.filterContainer1}>
        <div className={styles.filterContainer}>
          <button className={`${styles.filterBtn} ${filter === 'All' ? styles.activeFilter : ''}`} onClick={() => setFilter('All')}>All Publications</button>
          <button className={`${styles.filterBtn} ${filter === 'Conference' ? styles.activeFilter : ''}`} onClick={() => setFilter('Conference')}>Conferences</button>
          <button className={`${styles.filterBtn} ${filter === 'Journal' ? styles.activeFilter : ''}`} onClick={() => setFilter('Journal')}>Journals</button>
        </div>

        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={18} />
          <input 
            type="text"
            placeholder="Search by paper title..."
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.pubList}>
        {filteredPubs.length > 0 ? (
          filteredPubs.map((pub, index) => (
            <div key={index} className={styles.pubCardBox}>
              <div className={styles.accentBar}></div>
              <div className={styles.pubTopRow}>
                <span className={styles.pubBadge}>{pub.type.toUpperCase()}</span>
                <div className={styles.pubYearContainer}><Calendar size={14} /><span>{pub.year}</span></div>
              </div>
              <div className={styles.pubMiddleSection}>
                <h3 className={styles.pubTitle}>{pub.title}</h3>
                <p className={styles.pubAuthors}>{pub.authors}</p>
              </div>
              <div className={styles.pubBottomSection}>
                <span className={styles.pubVenue}>{pub.venue}</span>
                {pub.link && (
                  <a href={pub.link} target="_blank" rel="noopener noreferrer" className={styles.viewPaper}>
                    <ExternalLink size={14} /> View Paper
                  </a>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className={styles.noResults}>No publications found matching your search.</p>
        )}
      </div>
    </section>
  );
}