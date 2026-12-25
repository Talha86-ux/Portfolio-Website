import React from "react";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../utils";

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, demoLabel, imageFit },
}) => {
  return (
    <article className={styles.container}>
      <div
        className={`${styles.imageWrap} ${
          imageFit === "contain" ? styles.imageContain : ""
        }`}
      >
        <img
          src={getImageUrl(imageSrc)}
          alt={`Screenshot of ${title}`}
          className={styles.image}
        />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.skills}>
        {skills.map((skill) => {
          return (
            <li key={skill} className={styles.skill}>
              {skill}
            </li>
          );
        })}
      </ul>
      <div className={styles.links}>
        {demo ? (
          <a
            href={demo}
            className={styles.link}
            target="_blank"
            rel="noreferrer"
          >
            View demo
          </a>
        ) : (
          <span className={styles.noDemo}>{demoLabel || ""}</span>
        )}
      </div>
    </article>
  );
};
