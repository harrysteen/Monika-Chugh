import Header from '../../components/Header';
import LittlePausesGrid from '../../components/LittlePausesGrid';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Little Pauses | Monika Chugh - Author & Artist',
  description: 'Small, gentle activities from Monika Chugh: discover your dosha, find a poem for your mood, reflect with an eye exam for the soul, and rest your eyes.'
};

export default function LittlePausesPage() {
  return (
    <main className="min-vh-100 bg-cream text-dark overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <Header activePage="little-pauses" />
      <LittlePausesGrid />
      <Footer />
    </main>
  );
}
