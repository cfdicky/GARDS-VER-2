import React from 'react';
import Hero from '../components/Hero';
import SelectedWork from '../components/SelectedWork';
import Services from '../components/Services';
import Process from '../components/Process';
import Values from '../components/Values';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <Services />
      <Process />
      <Values />
      <Testimonials />
      <Contact />
    </main>
  );
}