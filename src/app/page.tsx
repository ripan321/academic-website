import styles from '@/styles/Home.module.css';
import Card from '@/components/Card';
import { updates } from '@/data/updates'; 

export default function HomePage() {
  return (
    <section className={styles.container}>
      <div className={styles.profileSection}>
        <div className={styles.imageWrapper}>
          <img src="/profile.jpg" alt="Prithwijit Guha" className={styles.profileImg} />
          <div className={styles.imageOverlay}>
            <a href="/cv.pdf" target="_blank" className={styles.cvButton}>
              View CV
            </a>
          </div>
        </div>
        
        <div className={styles.info}>
          <h1>Prithwijit Guha</h1>
          <p className={styles.title}>Professor of Electronics and Electrical Engineering</p>
          <p className={styles.group}>Multimedia Analytics Group</p>
          <a href="mailto:pguha@iitg.ernet.in" className={styles.emailLink}>
            ✉ pguha@iitg.ernet.in
          </a>
          <p className={styles.bio}>
            Dr. Prithwijit Guha is a Professor of Electrical and Electronic Engineering. 
            He specializes in Computer Vision and Machine Learning, specifically focusing 
            on Video Surveillance and News Broadcast Analytics.
          </p>
        </div>
      </div>

      <div className={styles.updatesSection}>
        <h2 className={styles.sectionHeading}>Recent Updates</h2>
        {updates.map((update, index) => (
          <Card 
            key={index}
            title={update.title}
            subtitle={update.date}
            description={update.desc}
          />
        ))}
      </div>
    </section>
  );
}