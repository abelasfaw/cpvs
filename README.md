## Project Title

# CPVS - Collaborative Puzzle Solving Platform

## Description

CPVS (Collaborative Puzzle Solving Platform) is a web application designed to provide a platform for users to solve puzzles collaboratively. It integrates with Supabase for authentication and database management, and is built using Next.js and React. Users can sign up, log in, view puzzles, solve them, and interact with other users through voting and potentially a leaderboard.

## Installation

To get this project up and running on your local machine, please follow these steps:

### Prerequisites

Before you begin, ensure you have the following installed:

*   Node.js (version 18.x or higher recommended)
*   npm (version 9.x or higher) or Yarn (version 1.x or higher)
*   Supabase project set up with the necessary tables (e.g., `profiles`, `puzzles`, `user_solved_puzzles`, `user_puzzle_votes`) and API keys.

Key dependencies for this project include:
*   `@supabase/ssr`: ^0.7.0
*   `@supabase/supabase-js`: ^2.57.4
*   `next`: 15.5.3
*   `react`: 19.1.0
*   `react-dom`: 19.1.0
*   `tailwindcss`: ^4
*   `typescript`: ^5

### Step-by-step instructions

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or yarn install
    ```

3.  **Configuration:**

    Create a `.env.local` file in the root of the project and add your Supabase environment variables:

    ```
    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
    ```

    Replace `YOUR_SUPABASE_URL` and `YOUR_PUBLIC_SUPABASE_ANON_KEY` with your actual Supabase project URL and public anon key.

## Usage

Once the project is installed, you can run it using the following commands:

### Running the development server

```bash
npm run dev
# or yarn dev
```

This will start the development server, typically accessible at `http://localhost:3000`.

### Building for production

```bash
npm run build
# or yarn build
```

### Starting the production server

```bash
npm run start
# or yarn start
```

## License

This project is licensed under the [License Name] - see the [LICENSE.md](LICENSE.md) file for details.
