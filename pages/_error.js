import React from 'react';
import Link from 'next/link';

function Error({ statusCode, err }) {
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
        {statusCode ? `${statusCode}` : 'Error'}
      </h1>
      <p
        style={{
          fontSize: '1.25rem',
          margin: '0 0 28px',
          color: '#666',
          maxWidth: '500px',
        }}
      >
        {statusCode
          ? `An error ${statusCode} occurred while loading this page.`
          : 'An unexpected error occurred.'}
      </p>
      {process.env.NODE_ENV !== 'production' && err?.message && (
        <pre
          style={{
            background: '#f8f9fa',
            padding: '16px 20px',
            borderRadius: '8px',
            maxWidth: '850px',
            width: '100%',
            overflow: 'auto',
            fontSize: '12px',
            color: '#b00d20',
            textAlign: 'left',
            marginBottom: '28px',
            border: '1px solid #eee',
          }}
        >
          {err.message}
        </pre>
      )}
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

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode, err: err ? { message: err.message } : null };
};

export default Error;
