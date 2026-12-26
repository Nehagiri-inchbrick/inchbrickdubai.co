import React from 'react';
import Link from 'next/link';

export default function Custom500() {
  return (
    <div
      style={{
        minHeight: '65vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 20px',
        textAlign: 'center',
        fontFamily: 'inherit',
        color: '#1a1a1a',
        backgroundColor: '#fff',
      }}
    >
      <h1
        style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          margin: '0 0 12px',
          color: '#d3122a',
        }}
      >
        500
      </h1>
      <p
        style={{
          fontSize: '1.25rem',
          margin: '0 0 28px',
          color: '#666',
          maxWidth: '500px',
        }}
      >
        Something went wrong on the server while loading this page.
      </p>
      <Link
        href="/"
        style={{
          padding: '14px 32px',
          background: 'linear-gradient(135deg, #d3122a 0%, #b00d20 100%)',
          color: '#fff',
          borderRadius: '50px',
          textDecoration: 'none',
          fontWeight: 700,
          boxShadow: '0 6px 20px rgba(211, 18, 42, 0.3)',
        }}
      >
        Return to Home →
      </Link>
    </div>
  );
}
