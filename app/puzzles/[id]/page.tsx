'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import styles from './PuzzlePage.module.css';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

interface PuzzlePageProps {
  params: { id: string };
}

const PuzzlePage: React.FC<PuzzlePageProps> = ({ params }) => {
  const [puzzle, setPuzzle] = React.useState<any>(null);
  const [loadingPuzzle, setLoadingPuzzle] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchPuzzle = async () => {
      const supabase = createClient();
      const { data, error } = await supabase.from('puzzles').select('*').eq('id', params.id).single();
      if (error) {
        console.error("Error fetching puzzle:", error);
        setError("Error loading puzzle.");
      } else {
        setPuzzle(data);
      }
      setLoadingPuzzle(false);
    };
    fetchPuzzle();
  }, [params.id]);

  const { user, loading } = useAuth();
  const router = useRouter();
  const [userAnswer, setUserAnswer] = React.useState('');
  const [solved, setSolved] = React.useState(false);
  const [showHint, setShowHint] = React.useState(false);

  if (loadingPuzzle) {
    return <div className={styles.container}>Loading puzzle...</div>;
  }

  if (error) {
    return <div className={styles.notFound}>{error}</div>;
  }

  if (!puzzle) {
    return <div className={styles.notFound}>Puzzle not found.</div>;
  }

  const handleSubmit = () => {
    if (userAnswer.toLowerCase() === puzzle.answer.toLowerCase()) {
      setSolved(true);
      alert('Correct!');
    } else {
      alert('Incorrect, try again!');
    }
  };

  const handleVote = async (voteType: 'upvote' | 'downvote') => {
    if (!user) {
      alert('You must be logged in to vote.');
      return;
    }

    const supabase = createClient();
    let newUpvotes = puzzle.upvotes;
    let newDownvotes = puzzle.downvotes;

    if (voteType === 'upvote') {
      newUpvotes += 1;
    } else {
      newDownvotes += 1;
    }

    const { error } = await supabase
      .from('puzzles')
      .update({ upvotes: newUpvotes, downvotes: newDownvotes })
      .eq('id', puzzle.id);

    if (error) {
      console.error("Error updating vote:", error);
      alert('Failed to record your vote.');
    } else {
      setPuzzle({ ...puzzle, upvotes: newUpvotes, downvotes: newDownvotes });
    }
  };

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
              {loading ? (
                <div>Loading authentication state...</div>
              ) : user ? (
                <>
                  {!solved ? (
                    <>
                      <input
                        type="text"
                        placeholder="Enter your answer here..."
                        className={styles.answerInput}
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                      />
                      <button className={styles.solveButton} onClick={handleSubmit}>Submit Solution</button>
                      {puzzle.hint && (
                        <button className={styles.hintButton} onClick={() => setShowHint(!showHint)}>
                          {showHint ? 'Hide Hint' : 'Show Hint'}
                        </button>
                      )}
                      {showHint && puzzle.hint && <p className={styles.hintText}>Hint: {puzzle.hint}</p>}
                    </>
                  ) : (
                    <div className={styles.voteSection}>
                      <button className={styles.voteButton} onClick={() => handleVote('upvote')}>👍</button>
                      <span>{puzzle.upvotes - puzzle.downvotes}</span>
                      <button className={styles.voteButton} onClick={() => handleVote('downvote')}>👎</button>
                    </div>
                  )}
                </>
              ) : (
                <button
                  className={styles.solveButton}
                  onClick={() => router.push('/auth/login?message=You must be logged in to solve puzzles or vote.')}
                >
                  Login to Solve / Vote
                </button>
              )}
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