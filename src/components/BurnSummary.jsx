import React from "react";

const BurnSummary = ({ workoutData, workoutHistory }) => {
  return (
    <div className="burn-summary">
      <h2>Burn Summary</h2>
      
      <div className="total-calories-display">
        <span className="total-label">TOTAL CALORIES BURNED</span>
        <div className="total-value">{workoutData.totalCalories.toFixed(0)}</div>
        <span className="total-unit">CALORIES</span>
      </div>
      

      <div className="simple-calculation">
        {workoutData.duration && workoutData.caloriesPerMinute ? (
          <p>
            <span>{workoutData.duration} min</span> × 
            <span> {workoutData.caloriesPerMinute} cal/min</span> = 
            <span> {workoutData.totalCalories.toFixed(0)} calories</span>
          </p>
        ) : (
          <p>Enter duration and calories per minute to calculate</p>
        )}
      </div>
      
      {workoutHistory.length > 0 && (
        <div className="workout-history">
          <h3>Workout History</h3>
          <div className="history-list">
            {workoutHistory.map((workout) => (
              <div key={workout.id} className="history-item">
                <div className="history-exercise">{workout.exerciseName}</div>
                <div className="history-details">
                  <span>{workout.duration} min</span>
                  <span>×</span>
                  <span>{workout.caloriesPerMinute} cal</span>
                  <span>=</span>
                  <span className="history-total">{workout.totalCalories.toFixed(0)} cal</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="history-total-summary">
            <strong>Daily Total:</strong>
            <span>
              {workoutHistory.reduce((sum, workout) => sum + workout.totalCalories, 0).toFixed(0)} cal
            </span>
          </div>
        </div>
      )}
    
    </div>
  );
};

export default BurnSummary;