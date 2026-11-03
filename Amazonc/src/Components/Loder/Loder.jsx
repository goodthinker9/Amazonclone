import React from 'react'

function Loder() {
  return (
    <div
      style={{position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(4px)',
        zIndex: 999,
        animation: 'pageFadeIn 0.3s ease both',}}
    >
      <div
        style={{width: 52,
          height: 52,
          borderRadius: '50%',
          border: '5px solid #f0c14b',
          borderTopColor: '#FF9900',
          animation: 'spin 0.85s linear infinite',}}
      />
      <p style={{marginTop: 16, color: '#131921', fontWeight: 600, letterSpacing: 1}}>
        Loading…
      </p>
    </div>
  );
}

export default Loder;
