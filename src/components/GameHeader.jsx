


export const GameHeader=( {score ,move,onReset})=>{
  return(
    <div className="game-header">
      <h1>Memory Card Game</h1>
      <div className="stats">
        <div className="stat-item">
          <span className="stat-level">Score :</span>
          <span className="stat-value">{score} </span>
          </div>
        <div className="stat-item">
          <span className="stat-level">Move :</span>
          <span className="stat-value">{move}</span>
          </div>
      </div>
      <button className="reset-btn" onClick={onReset}>New Game</button>





    </div>
  )
}