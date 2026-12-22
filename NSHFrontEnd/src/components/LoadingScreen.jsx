export default function LoadingScreen({ hidden }) {
  return (
    <div id="loading-screen" className={`loading-screen${hidden ? ' hide' : ''}`}>
      <svg className="loading-svg" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMid meet">
        <text className="drawing-text" x="500" y="150" textAnchor="middle">
          <tspan x="500" dy="0">NobleShield</tspan>
          <tspan x="500" dy="1.05em">Hygiene</tspan>
        </text>
      </svg>
    </div>
  );
}