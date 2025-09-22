import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import styles from './PuzzlePage.module.css';
import { puzzles } from '@/lib/seed';

interface PuzzlePageProps {
  params: { id: string };
}

const PuzzlePage: React.FC<PuzzlePageProps> = ({ params }) => {
  const puzzle = puzzles.find(p => p.id === params.id);

  if (!puzzle) {
    return <div className={styles.notFound}>Puzzle not found.</div>;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{puzzle.title}</h1>
        <nav className={styles.nav}>
          <ul>
            <li><a href="/puzzles">Back to Puzzles</a></li>
          </ul>
        </nav>
      </header>
      <main className={styles.mainContent}>
        <Card className={styles.puzzleCard}>
          <CardHeader className={styles.puzzleCardHeader}>
            <CardTitle className={styles.puzzleCardTitle}>{puzzle.question}</CardTitle>
            <CardDescription className={styles.puzzleCardDescription}>Category: {puzzle.category}</CardDescription>
          </CardHeader>
          <CardContent className={styles.puzzleCardContent}>
            <p>This is where the puzzle content and solution interface will go.</p>
            <p>Difficulty: <span className={`${styles.difficulty} ${styles[puzzle.difficulty.toLowerCase()]}`}>{puzzle.difficulty}</span></p>
            <div className={styles.answerSection}>
              <input
                type="text"
                placeholder="Enter your answer here..."
                className={styles.answerInput}
              />
              <button className={styles.solveButton}>Submit Solution</button>
            </div>
            {/* Add your puzzle solving interface here */}
          </CardContent>
          <CardFooter className={styles.puzzleCardFooter}>
            {/* The solve button is moved to the answerSection */}
          </CardFooter>
        </Card>
      </main>
    </div>
  );
};

export default PuzzlePage;