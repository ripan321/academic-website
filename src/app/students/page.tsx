import { phdStudents, phdIntro, mastersStudents, mastersIntro } from '../../data/students';
import styles from '@/styles/Home.module.css';
import { Mail } from 'lucide-react';

export default function StudentsPage() {
  return (
    <section className={styles.container}>
      {/* --- PhD Section --- */}
      <h1 id="phd" className={styles.sectionHeading}>PhD Students</h1>
      <p className={styles.researchIntro}>{phdIntro}</p>

      <div className={styles.researchGrid} style={{ marginBottom: '4rem' }}>
        {phdStudents.map((student, index) => (
          <StudentCard key={index} student={student} />
        ))}
      </div>

      {/* --- Master's Section --- */}
      <h1 id="masters" className={styles.sectionHeading}>Master's Students</h1>
      <p className={styles.researchIntro}>{mastersIntro}</p>

      <div className={styles.researchGrid}>
        {mastersStudents.map((student, index) => (
          <StudentCard key={index} student={student} />
        ))}
      </div>
    </section>
  );
}


function StudentCard({ student }: { student: any }) {
  return (
    <div className={styles.pubCardBox}>
      <div className={styles.accentBar}></div>
      <div className={styles.studentContent}>
        <h3 className={styles.pubTitle}>{student.name}</h3>
        <p className={styles.studentYear}>{student.year}</p>
        
        <div className={styles.focusSection}>
          <span className={styles.focusLabel}>RESEARCH FOCUS:</span>
          <p className={styles.focusText}>{student.focus}</p>
        </div>

        <div className={styles.studentEmail} style={{ display: 'flex', flexDirection: 'row', gap: '0.4rem', alignItems: 'center',color: '#0070f3' }}>
          <Mail size={14} />
          <a href={`mailto:${student.email}`}>{student.email}</a>
        </div>
      </div>
    </div>
  );
}