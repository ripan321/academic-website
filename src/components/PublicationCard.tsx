import styles from '@/styles/Home.module.css';
import { Calendar, ExternalLink } from 'lucide-react';

interface PubCardProps {
  type: string;
  year: number | string;
  title: string;
  authors: string;
  venue: string;
  link?: string;
}

export default function PublicationCard({ type, year, title, authors, venue, link }: PubCardProps) {
  return (
    <div className={styles.pubCardBox}>
      {/* 1. TOP SECTION */}
      <div className={styles.pubTopRow}>
        <span className={styles.pubBadge}>{type.toUpperCase()}</span>
        <div className={styles.pubYearContainer}>
          <Calendar size={14} />
          <span>{year}</span>
        </div>
      </div>

      {/* 2. MIDDLE SECTION */}
      <div className={styles.pubMiddleSection}>
        <h3 className={styles.pubTitle}>{title}</h3>
        <p className={styles.pubAuthors}>{authors}</p>
      </div>

      {/* 3. BOTTOM SECTION */}
      <div className={styles.pubBottomSection}>
        <span className={styles.pubVenue}>{venue}</span>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className={styles.viewPaper}>
            <ExternalLink size={14} /> View Paper
          </a>
        )}
      </div>
    </div>
  );
}