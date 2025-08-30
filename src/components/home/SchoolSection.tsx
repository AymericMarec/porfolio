import styles from "styles/home.module.css"

export default function School(){
    return (
    <section className={styles.schoolSection}>
        <div className={styles.schoolContainer}>
          <div className={styles.schoolImage}>
            <div className={styles.imagePlaceholder}>
              <span>🏫</span>
              <p>Image de l'école</p>
            </div>
          </div>

          <div className={styles.schoolContent}>
            <h2 className={styles.schoolTitle}>Mon École</h2>
            <p className={styles.schoolDescription}>
              Actuellement en Bachelor Développement à Ynov Bordeaux, je me prépare à poursuivre un Master Full Stack.
              Ma formation m’a principalement permis de me concentrer sur le développement web back-end, avec des bases solides en front, bases de données et projets en équipe.
               J’ai également découvert, à travers les cours, des notions d’infrastructure, réseau, cybersécurité ou meme de gamedev.
            </p>
            <a href="/school">
              <button className={styles.schoolCTA}>
                En savoir plus
              </button>
            </a>
          </div>
        </div>
      </section>)
}