import Navbar from './components/Navbar';
import Hero from './components/Hero';

export default function App() {
  return (
    <div className="min-h-screen bg-tech-bg selection:bg-tech-blue/20 selection:text-tech-blue font-sans">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
}
