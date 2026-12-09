import ProfileCard from './components/ProfileCard/ProfileCard';
import Stopwatch from './components/Stopwatch/Stopwatch';
import './App.css';

function App() {
  return (
    <main className="app">
      <ProfileCard name="John Doe" role="Frontend Developer" />
      <Stopwatch />
    </main>
  );
}

export default App;
