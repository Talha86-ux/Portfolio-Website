import React from "react";
import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Skills & Experience</h2>
      <div className={styles.content}>
        <div className={styles.skills}>
          {skills.map((skill) => {
            return (
              <div key={skill.title} className={styles.skill}>
                <div className={styles.skillImageContainer}>
                  <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
                </div>
                <p>{skill.title}</p>
              </div>
            );
          })}
        </div>
        <ol className={styles.history}>
          {history.map((item) => {
            return (
              <li
                key={`${item.organisation}-${item.role}-${item.startDate}`}
                className={styles.historyItem}
              >
                <div className={styles.historyImageContainer}>
                  <img
                    src={getImageUrl(item.imageSrc)}
                    alt={`${item.organisation} logo`}
                  />
                </div>
                <div className={styles.historyItemDetails}>
                  <h3>{item.role}</h3>
                  <p>{item.organisation}</p>
                  <p className={styles.historyDates}>
                    {item.startDate} – {item.endDate}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
