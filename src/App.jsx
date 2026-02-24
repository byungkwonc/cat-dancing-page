import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/animations.css';
import './App.css';

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation(true);

  return (
    <div className="app">
      <h1 className="title">Dancing Cat</h1>
      <DancingCat isPlaying={isPlaying} speed={speed} />
      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
      />
      <p className="hint">고양이를 클릭하거나 버튼으로 조절하세요!</p>
    </div>
  );
}
