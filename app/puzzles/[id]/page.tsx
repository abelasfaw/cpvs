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

/**
 * PuzzlePage component displays a single puzzle, handles user interaction for solving,
 * and manages voting functionality for authenticated users.
 *
 * Why it's needed:
 * - Provides the core interface for users to engage with individual puzzles.
 * - Integrates puzzle fetching, answer submission, and voting mechanisms.
 * - Ensures a dynamic and interactive experience for puzzle solving.
 *
 * Assumptions:
 * - Supabase client is correctly configured for client-side operations.
 * - The `AuthContext` provides the current user's authentication status.
 * - The `puzzles` table in Supabase contains `id`, `title`, `question`, `answer`, `category`, `difficulty`, `upvotes`, and `downvotes` columns.
 * - The `user_solved_puzzles` table exists for recording solved puzzles.
 * - The `user_puzzle_votes` table exists for recording user votes.
 * - `PuzzlePage.module.css` provides the necessary styling.
 *
 * Edge cases:
 * - Puzzle not found: Displays an error message.
 * - Unauthenticated users: Prompts them to log in to solve or vote.
 * - Already voted: Prevents multiple votes from the same user on the same puzzle.
 * - Network errors: Displays alerts for failed operations (fetching, solving, voting).
 *
 * Connections to other components:
 * - `createClient`: Used to interact with Supabase for data fetching and updates.
 * - `useAuth`: Consumes the authentication context to get user information.
 * - `useRouter`: From `next/navigation`, used for programmatic navigation (e.g., to login page).
 * - `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`: UI components for displaying puzzle details.
 * - `PuzzlePage.module.css`: Provides styling for the page.
 */
const PuzzlePage: React.FC<PuzzlePageProps> =  ({ params }) => {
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

  const handleSubmit = async () => {
    if (userAnswer.toLowerCase() === puzzle.answer.toLowerCase()) {
      setSolved(true);
      alert('Correct!');

      // Record solved puzzle
      if (user) {
        const supabase = createClient();
        const { error } = await supabase.from('user_solved_puzzles').insert({
          user_id: user.id,
          puzzle_id: puzzle.id,
        });

        if (error) {
          console.error("Error recording solved puzzle:", error);
        }
      }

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

    // Check if the user has already voted for this puzzle
    const { data: existingVote, error: fetchError } = await supabase
      .from('user_puzzle_votes')
      .select('*')
      .eq('user_id', user.id)
      .eq('puzzle_id', puzzle.id)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 means no rows found
      console.error("Error fetching existing vote:", fetchError);
      alert('Failed to check your previous vote.');
      return;
    }

    if (existingVote) {
      alert('You have already voted for this puzzle.');
      return;
    }

    let newUpvotes = puzzle.upvotes;
    let newDownvotes = puzzle.downvotes;

    if (voteType === 'upvote') {
      newUpvotes += 1;
    } else {
      newDownvotes += 1;
    }

    // Record the new vote
    const { error: insertError } = await supabase.from('user_puzzle_votes').insert({
      user_id: user.id,
      puzzle_id: puzzle.id,
      vote_type: voteType,
    });

    if (insertError) {
      console.error("Error recording vote:", insertError);
      alert('Failed to record your vote.');
      return;
    }

    // Update puzzle's upvotes/downvotes
    const { error: updateError } = await supabase
      .from('puzzles')
      .update({ upvotes: newUpvotes, downvotes: newDownvotes })
      .eq('id', puzzle.id);

    if (updateError) {
      console.error("Error updating puzzle votes:", updateError);
      alert('Failed to update puzzle votes.');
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
            {/* Removed placeholder text */}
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
            {user && !solved && (
              <button className={styles.solveButton} onClick={handleSubmit}>Submit Solution</button>
            )}
          </CardFooter>
        </Card>
      </main>
    </div>
  );
};

export default PuzzlePage;