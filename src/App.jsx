import './App.css';
import Cards from "./components/Cards";
import rohit from './assets/rohit.webp';
import Virat from './assets/Virat.webp';
import MyHooksDemo from './components/myHooksDemo';

function App() {
  return (
    <>
      <h1>My Demo App</h1>

      <Cards
        pic={rohit}
        title="Rohit Sharma"
        desc="MI King Batsman"
      />

      <Cards
        pic={Virat}
        title="Virat Kohli"
        desc="King of India"
      />

      <MyHooksDemo />
    </>
  );
}

export default App;