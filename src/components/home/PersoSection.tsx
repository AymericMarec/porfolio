import styles from "styles/home.module.css"

export default function WebSite(){
    return (

    <section className={styles.projectsSection}>
        <div className={styles.projectsContainer}>
          <div className={styles.projectsImage}>
            <div className={styles.imagePlaceholder}>
              <span>🌐</span>
              <p>Mes projets persos</p>
            </div>
          </div>

          <div className={styles.projectsContent}>
            <h2 className={styles.projectsTitle}>Mes projets persos</h2>
            <p className={styles.projectsDescription}>
              Curieux et explorateur, je réalise des projets personnels pour tester de nouvelles technologies et approfondir mes compétences.
              Chaque projet est l’occasion de créer, expérimenter et apprendre de manière concrète.
            </p>
            <a href="/perso">
              <button className={styles.projectsCTA}>
                Voir mes projets
              </button>
            </a>
          </div>
        </div>
      </section>
    )
}