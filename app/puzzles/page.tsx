import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import styles from "./PuzzlesPage.module.css"; // Import the CSS module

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