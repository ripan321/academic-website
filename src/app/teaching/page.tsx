"use client";

import { courses, teachingIntro } from '../../data/teaching';
import styles from '@/styles/Home.module.css';
import { BookOpen } from 'lucide-react';

export default function TeachingPage() {
  return (
    <section className={styles.container}>

      <h1 className={styles.sectionHeading}>Teaching</h1>
      

      <p className={styles.researchIntro}>{teachingIntro}</p>


      <div className={styles.pubList}>
        {courses.map((course, index) => (
          <div key={index} className={styles.pubCardBox}>
            {/* The Blue Accent Bar on the left */}
            <div className={styles.accentBar}></div>
            
            <div className={styles.teachingCardContent}>


              <div className={styles.teachingInfo}>

                <div className={styles.pubTopRow}>
                  <span className={styles.courseCode}>{course.code}</span>
                  <span className={styles.semesterBadge}>{course.semester}</span>
                </div>
                

                <h3 className={styles.pubTitle}>{course.title}</h3>
                <p className={styles.pubAuthors}>{course.description}</p>
                

                <div className={styles.graduateLevel}>Graduate-level</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}