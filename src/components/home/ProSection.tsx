import styles from "styles/home.module.css"

export default function Pro(){
    return (
    <section className={styles.experienceSection}>
        <div className={styles.experienceContainer}>
          <div className={styles.experienceContent}>
            <h2 className={styles.experienceTitle}>Expériences Professionnelles</h2>
              <p className={styles.experienceDescription}>
                  J’ai eu l’opportunité de travailler sur plusieurs missions en entreprise, développant ainsi mes compétences techniques et professionnelles.
                  Chaque expérience m’a permis d’apprendre de nouvelles méthodes, d’évoluer en équipe et de mieux comprendre le monde du développement.
              </p>
            <a href="/pro">
              <button className={styles.experienceCTA}>
                Découvrir mes expériences
              </button>
            </a>
          </div>

          <div className={styles.experienceImage}>
            <div className={styles.imagePlaceholder}>
              <span>💼</span>
              <p>Expériences pro</p>
            </div>
          </div>
        </div>
      </section>
    )
}