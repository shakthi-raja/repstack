import { useState } from "react";
import { useWorkoutsContext } from "../hooks/useWorkoutsContext";
import { useAuthContext } from "../hooks/useAuthContext";

// date fns
import { formatDistanceToNow } from "date-fns";

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(workout.title);
  const [load, setLoad] = useState(workout.load);
  const [reps, setReps] = useState(workout.reps);
  const [sets, setSets] = useState(workout.sets);

  const handleDelete = async () => {
    if (!user) {
      return;
    }

    const response = await fetch(
      "http://localhost:4000/api/workouts/" + workout._id,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      },
    );

    if (response.ok) {
      dispatch({ type: "DELETE_WORKOUT", payload: workout });
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!user) {
      return;
    }

    const updatedWorkout = { title, load, reps, sets };

    const response = await fetch(
      "http://localhost:4000/api/workouts/" + workout._id,
      {
        method: "PATCH",
        body: JSON.stringify(updatedWorkout),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      },
    );

    const json = await response.json();

    if (response.ok) {
      dispatch({ type: "UPDATE_WORKOUT", payload: json });
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="workout-details">
        <form onSubmit={handleUpdate} style={{ padding: "24px", border: "none", boxShadow: "none" }}>
          <h4 style={{ padding: 0, border: "none", background: "none", marginBottom: "15px" }}>Edit Workout</h4>
          
          <label>Exercise Title:</label>
          <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />

          <label>Load (in kg):</label>
          <input
            type="number"
            onChange={(e) => setLoad(e.target.value)}
            value={load}
          />

          <label>Number of Sets:</label>
          <input
            type="number"
            onChange={(e) => setSets(e.target.value)}
            value={sets}
          />

          <label>Number of Reps:</label>
          <input
            type="number"
            onChange={(e) => setReps(e.target.value)}
            value={reps}
          />

          <button>Save</button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="cancel"
          >
            Cancel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      
      <div className="workout-actions">
        <span
          className="material-symbols-rounded edit-icon"
          onClick={() => setIsEditing(true)}
        >
          edit
        </span>
        <span
          className="material-symbols-rounded delete-icon"
          onClick={handleDelete}
        >
          delete
        </span>
      </div>

      <div className="workout-content">
        <div className="workout-stats">
          <div className="stat-box">
            <span className="stat-label">Load</span>
            <span className="stat-value">{workout.load}<span className="stat-unit">kg</span></span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Sets</span>
            <span className="stat-value">{workout.sets}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Reps</span>
            <span className="stat-value">{workout.reps}</span>
          </div>
        </div>

        <div className="workout-time">
          {formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}
        </div>
      </div>
    </div>
  );
};

export default WorkoutDetails;