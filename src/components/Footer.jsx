import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        <p className="mb-1" style={{ fontFamily: 'Georgia, serif' }}>
          © {new Date().getFullYear()} Pawn Galaxy — Universe's Timeless, Pawned Here
        </p>
        <p className="mb-0" style={{ fontSize: '0.9rem', color: '#d4af37' }}>
          Crafted with care | Contact: support@pawngalaxy.com
        </p>
      </div>
    </footer>
  );
}

export default Footer;
