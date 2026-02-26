import { researchAreas, researchIntro } from '../../data/research';
import Card from '@/components/Card';
import styles from '@/styles/Home.module.css';

export default function ResearchPage() {
  return (
    <section>
      <h1 className={styles.sectionHeading}>Research Areas</h1>
      

      <p className={styles.researchIntro}>
        {researchIntro}
      </p>
      
      <div className={styles.researchGrid}>
        {researchAreas.map((area) => (
          <Card 
            key={area.title}
            title={area.title}
            description={area.description}
          >
            <div className={styles.tagContainer}>
              {area.topics.map((topic: string) => (
                <span key={topic} className={styles.researchTag}>
                  {topic}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}