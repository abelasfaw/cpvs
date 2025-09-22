'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

interface LeaderboardEntry {
  id: string;
  solved_count: number;
  user_email: string; // Using user_email for display
}

// Mock data for the leaderboard
const mockLeaderboardData: LeaderboardEntry[] = [
  { id: '1', solved_count: 15, user_email: 'alice@example.com' },
  { id: '2', solved_count: 12, user_email: 'bob@example.com' },
  { id: '3', solved_count: 10, user_email: 'charlie@example.com' },
  { id: '4', solved_count: 8, user_email: 'david@example.com' },
  { id: '5', solved_count: 5, user_email: 'eve@example.com' },
];

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setLeaderboard(mockLeaderboardData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>Loading leaderboard...</div>;
  }

  if (error) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px', color: '#6A0572' }}>Leaderboard</h1>
      <div style={{ maxWidth: '800px', margin: '0 auto', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <ul style={{ listStyle: 'none', padding: '0' }}>
          {leaderboard.map((entry, index) => (
            <li key={entry.user_email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', marginRight: '10px', color: '#6A0572' }}>{index + 1}.</span>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#6A0572', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold', marginRight: '10px' }}>
                  {entry.user_email.charAt(0).toUpperCase()}
                </div>
                <div style={{ color: '#6A0572' }}>
                  <p style={{ margin: '0', fontWeight: 'bold' }}>{entry.user_email}</p>
                </div>
              </div>
              <span style={{ fontWeight: 'bold', fontSize: '1.2em', color: '#32CD32' }}>{entry.solved_count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}