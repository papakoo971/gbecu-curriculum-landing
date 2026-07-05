import Header from './components/Header';
import Hero from './components/Hero';
import MaterialCards from './components/MaterialCards';
import QnaSection from './components/QnaSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <MaterialCards />
        <QnaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
