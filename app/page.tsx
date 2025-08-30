import TypingAnimation from 'components/TypingAnimation';
import StarryNight from 'components/StarryNight';
import School from 'components/home/SchoolSection';
import Pro from 'components/home/ProSection';
import WebSite from 'components/home/PersoSection';
import styles from 'styles/home.module.css';


export default function Home() {
  return (
    <main className={styles.mainContainer}>

      <div className={styles.animatedBackground}>
        <StarryNight />
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.textContainer}>
          <div className={styles.titleContainer}>
            <h1 className={`${styles.title} ${styles.glow}`}>
              <TypingAnimation 
                text="I'm Aymeric" 
                speed={150}
                className={styles.title}
              />
            </h1>
          </div>

          <div className={`${styles.fadeIn}`} style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
            <h2 className={styles.subtitle}>
              Développeur Full Stack
            </h2>
          </div>
        </div>
      </div>

      <School/>

      <Pro/>

      <WebSite/>
    </main>
  );
}
