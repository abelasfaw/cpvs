import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import styles from "./PuzzlesPage.module.css"; // Import the CSS module

/**
 * PuzzlesPage component displays a list of puzzles, allowing users to browse, filter, and sort them.
 * It fetches puzzle data from Supabase and renders each puzzle as a card.
 *
 * Why it's needed:
 * - Provides the main entry point for users to discover and select puzzles.
 * - Integrates with Supabase to dynamically load puzzle content.
 * - Offers filtering and sorting options to enhance user experience.
 *
 * Assumptions:
 * - Supabase client is correctly configured for server-side operations.
 * - The `puzzles` table in Supabase contains `id`, `question`, `category`, `difficulty`, `upvotes`, and `downvotes` columns.
 * - `PuzzlesPage.module.css` provides the necessary styling.
 *
 * Edge cases:
 * - No puzzles found: Displays a message indicating that no puzzles are available.
 * - Error fetching puzzles: Displays an error message if there's an issue with data retrieval.
 *
 * Connections to other components:
 * - `createClient`: Used to interact with Supabase for fetching puzzle data.
 * - `Link`: From `next/link`, used for navigation to individual puzzle pages, home, leaderboard, and profile.
 * - `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`: UI components for displaying puzzle details.
 * - `PuzzlesPage.module.css`: Provides styling for the page.
 */
export default async function PuzzlesPage() {
  const supabase = await createClient();
  const { data: puzzles, error } = await supabase.from("puzzles").select("*");

  if (error) {
    console.error("Error fetching puzzles:", error);
    return <div>Error loading puzzles.</div>;
  }

  if (!puzzles) {
    return <div>No puzzles found.</div>;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Puzzle Game</h1>
        <nav className={styles.nav}>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/leaderboard">Leaderboard</Link></li>
            <li><Link href="/profile">Profile</Link></li>
          </ul>
        </nav>
      </header>

      <div className={styles.filterSortBar}>
        <div>
          <label htmlFor="difficulty-filter">Filter by Difficulty:</label>
          <select id="difficulty-filter">
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <div>
          <label htmlFor="sort-by">Sort by:</label>
          <select id="sort-by">
            <option value="newest">Newest</option>
            <option value="hardest">Hardest</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      <div className={styles.puzzleGrid}>
        {puzzles.map((puzzle) => (
          <Card key={puzzle.id} className={styles.puzzleCard}>
            <CardHeader className={styles.puzzleCardHeader}>
              <CardTitle className={styles.puzzleCardTitle}>{puzzle.question}</CardTitle>
              <CardDescription className={styles.puzzleCardDescription}>
                {/* Placeholder for puzzle icon/thumbnail */}
                A challenging brain teaser.
              </CardDescription>
            </CardHeader>
            <CardContent className={styles.puzzleCardContent}>
              <p>Votes: {puzzle.votes}</p>
              <p>Completion Status: Incomplete</p> {/* Placeholder for completion status */}
            </CardContent>
            <CardFooter className={styles.puzzleCardFooter}>
               <span className={`${styles.difficulty} ${styles[puzzle.difficulty.toLowerCase()]}`}>
                {puzzle.difficulty}
              </span>
              <div className={styles.puzzleVotes}>
                <span>⬆ {puzzle.upvotes}</span>
                <span>⬇ {puzzle.downvotes}</span>
              </div>
              <a href={`/puzzles/${puzzle.id}`} className={styles.solveButton}>Solve</a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}