import ProfileCard from './components/ProfileCard/ProfileCard';
import SignUp from './components/SignUp/SignUp';
import Stopwatch from './components/Stopwatch/Stopwatch';
import GithubUser from './components/GithubUser/GithubUser';
import './App.css';

function App() {
  return (
    <main className="app">
      <SignUp />
      <GithubUser />
      <ProfileCard name="John Doe" role="Frontend Developer" />
      <Stopwatch />
    </main>
  );
}

export default App;
