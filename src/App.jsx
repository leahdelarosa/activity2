import React, { useState } from "react";
import "./App.css";
import WorkoutForm from "./components/WorkoutForm";
import BurnSummary from "./components/BurnSummary";

function App() {
  const [workoutData, setWorkoutData] = useState({
    exerciseName: "",
    duration: "",
    caloriesPerMinute: "",
    totalCalories: 0
  });

  const [workoutHistory, setWorkoutHistory] = useState([]);

  const handleInputChange = (name, value) => {
    const newData = {
      ...workoutData,
      [name]: value
    };

    if (name === "duration" || name === "caloriesPerMinute") {
      const duration = name === "duration" ? value : workoutData.duration;
      const caloriesPerMinute = name === "caloriesPerMinute" ? value : workoutData.caloriesPerMinute;
      
      if (duration && caloriesPerMinute) {
        newData.totalCalories = parseFloat(duration) * parseFloat(caloriesPerMinute);
      } else {
        newData.totalCalories = 0;
      }
    }

    setWorkoutData(newData);
  };

  const handleClearLog = () => {
    setWorkoutData({
      exerciseName: "",
      duration: "",
      caloriesPerMinute: "",
      totalCalories: 0
    });
  };

  const handleAddWorkout = () => {
    if (workoutData.exerciseName && workoutData.duration && workoutData.caloriesPerMinute) {
      const newWorkout = {
        ...workoutData,
        id: Date.now()
      };
      setWorkoutHistory([...workoutHistory, newWorkout]);
      handleClearLog();
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1> Workout Tracker</h1>
        <p>Track your exercises and calories burned</p>
      </header>
      
      <div className="workout-container">
        <WorkoutForm 
          workoutData={workoutData}
          onInputChange={handleInputChange}
          onClearLog={handleClearLog}
          onAddWorkout={handleAddWorkout}
        />
        
        <BurnSummary 
          workoutData={workoutData}
          workoutHistory={workoutHistory}
        />
      </div>
    </div>
  );
}

export default App;