"use client";
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section id="hero" style={{padding: 'clamp(4rem, 10vw, 8rem) 1rem', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <h1 style={{fontSize: 'clamp(2rem, 5vw, 4rem)', color: '#1A73E8'}}>
            Laptop Marketplace
          </h1>
        </section>
      </main>
    </>
  );
}