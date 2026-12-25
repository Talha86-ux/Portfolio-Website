import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hello, I am Talha</h1>
        <p className={styles.description}>
          I am a full-stack AI developer with 4.5+ years of experience working in
          Ruby on Rails, Python, RAG, LLMs, React.js, and low-code Retool.
        </p>
        <a className={styles.workBtn} href="#projects">
          View my Work
        </a>
      </div>
      <img
        src={getImageUrl("hero/my_pic.jpg")}
        alt="Portrait of Talha Khalid"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
}
