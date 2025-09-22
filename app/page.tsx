import { redirect } from 'next/navigation';

export default function Home() {
  /**
   * Home component that redirects users to the puzzles page.
   *
   * Why it's needed:
   * - Serves as the default entry point for the application.
   * - Immediately redirects unauthenticated users to the puzzles page, ensuring they land on a functional part of the application.
   *
   * Assumptions:
   * - The '/puzzles' route is always available and accessible.
   * - The application flow intends for users to start their journey at the puzzles page.
   *
   * Edge cases:
   * - If the '/puzzles' route is ever removed or becomes inaccessible, this redirect will fail.
   *
   * Connections to other components:
   * - Directly interacts with Next.js's `redirect` function for navigation.
   * - The target '/puzzles' page is a core part of the application's user experience.
   */
  redirect('/puzzles');
}
