import React from "react";
import { useParams } from "react-router-dom";
import useCourses from "../../hooks/useCourses";
import styles from "./Detail.module.css";

const CourseDetails = () => {
  const { id } = useParams();
  const { data: courses = [], isLoading } = useCourses();

  const currentCourse = courses.find((course) => String(course.id) === id);

  if (isLoading) return <h2>Loading...</h2>;

  if (!currentCourse) return <h2>Course not found</h2>;

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
  
        <div className={styles.left}>
          <img
            src={currentCourse.image}
            alt={currentCourse.title}
            className={styles.image}
          />
        </div>

      
        <div className={styles.right}>
          <h1 className={styles.title}>{currentCourse.title}</h1>

          <p className={styles.description}>{currentCourse.description}</p>

          <div className={styles.meta}>
            <span>👨‍🏫 {currentCourse.teacher}</span>
            <span>⭐ {currentCourse.rating}</span>
            <span>🎓 {currentCourse.students} students</span>
          </div>

          <div className={styles.infoGrid}>
            <div>📚 {currentCourse.lessons} lessons</div>
            <div>⏱ {currentCourse.duration}</div>
            <div>📊 {currentCourse.level}</div>
            <div>🏷 {currentCourse.category}</div>
          </div>

          <div className={styles.priceBox}>
            <span className={styles.price}>${currentCourse.price}</span>

            {currentCourse.oldPrice && (
              <span className={styles.oldPrice}>${currentCourse.oldPrice}</span>
            )}
          </div>

          <button className={styles.buyBtn}>Enroll Now</button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
