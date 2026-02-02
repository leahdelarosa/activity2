import React from "react";

const WorkoutForm = ({ workoutData, onInputChange, onClearLog, onAddWorkout }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onInputChange(name, value);
  };

  return (
    <div className="workout-form">
      <h2> Add New Workout</h2>
      
      <div className="form-group">
        <label htmlFor="exerciseName">Exercise Name:</label>
        <input
          type="text"
          id="exerciseName"
          name="exerciseName"
          value={workoutData.exerciseName}
          onChange={handleChange}
          placeholder="e.g., Running, Cycling, Swimming"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="duration">Duration (minutes):</label>
        <input
          type="number"
          id="duration"
          name="duration"
          value={workoutData.duration}
          onChange={handleChange}
          placeholder="Enter duration in minutes"
          min="1"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="caloriesPerMinute">Calories Per Minute:</label>
        <input
          type="number"
          id="caloriesPerMinute"
          name="caloriesPerMinute"
          value={workoutData.caloriesPerMinute}
          onChange={handleChange}
          placeholder="Calories burned per minute"
          min="1"
          step="0.1"
        />
      </div>
      
      <div className="form-buttons">
        <button 
          className="btn-clear" 
          onClick={onClearLog}
        >
          Clear Form
        </button>
      </div>
    
    </div>
  );
};

export default WorkoutForm;