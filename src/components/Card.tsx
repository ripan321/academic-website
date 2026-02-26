import styles from '@/styles/Card.module.css';
import { Calendar } from 'lucide-react';

interface CardProps {
  title: string;
  subtitle?: string; 
  description: string;
  children?: React.ReactNode;
  showAccent?: boolean;
}

export default function Card({ title, subtitle, description, children, showAccent = true }: CardProps) {
  return (
    <div className={styles.card}>
      {showAccent && <div className={styles.accentBar} />}
      
      {subtitle && (
        <div className={styles.header}>
          <Calendar size={14} />
          <span>{subtitle}</span>
        </div>
      )}
      
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.content}>{description}</p>
      
      {children && <div className={styles.footer}>{children}</div>}
    </div>
  );
}