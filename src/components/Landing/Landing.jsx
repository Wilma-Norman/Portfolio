import styles from "./Landing.module.css"

const Landing = () => {
    return( 
        <div className={styles.wraper}>
            <p className={styles.header}>Wilmas Portfolio</p>
            <p className={styles.title}>Frontend Developer</p>
            <p className={styles.text}>I build creative, responsive and user-friendly digital experiences, with a passion for frontend development and thoughtful design.</p>
            <p className={styles.text}>Under Projects, you'll find my recent work, professional experience and other projects I've built along the way.</p>
            <p className={styles.text}>Under About, you can learn more about me, my background and who I am as a person.</p>
        </div>
    )
}

export default Landing