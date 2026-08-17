import styles from './StudentCard.module.css';

function StudentCard({ student }) {
  const isProbation = student.status === 'On Probation';
  const isDeanLister = student.gwa <= 1.75;

  return (
    <div className={`${styles.card} ${isProbation ? styles.probation : ''}`}>
      <div className={styles.header}>
        <h2>{student.name}</h2>

        {isDeanLister && (
          <span className={styles.badge}>Dean's Lister</span>
        )}
      </div>

      <div className={styles.details}>
        <p>
          <strong>Course:</strong> {student.course}
        </p>

        <p>
          <strong>Year Level:</strong> {student.yearLevel}
        </p>

        <p>
          <strong>Status:</strong> {isProbation ? 'On Probation' : student.status}
        </p>

        <p>
          <strong>GWA:</strong> {student.gwa.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default StudentCard;