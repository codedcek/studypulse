// Reading guide: this module contains the Timer part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState, useEffect } from 'react';

// Timer makes the steps below reusable wherever this helper is called.
function Timer() {
    // This stores the current countdown value.
    const [seconds, setSeconds] = useState(10);

    // This stores whether the timer is running or paused.
    const [started, setStarted] = useState(false);

    // This stores the selected timer length.
    // It is used when the reset button is clicked.
    const [selectedSeconds, setSelectedSeconds] = useState(10);

    useEffect(function() {
        // If the timer has not started, do not create an interval.
        if (!started) {
            return;
        }

        const interval = setInterval(function() {
            setSeconds(function(seconds) {
                // Stop the timer at 0.
                if (seconds <= 0) {
                    clearInterval(interval);
                    return 0;
                }

                return seconds - 1;
            });
        }, 1000);

        // Clear the interval when the component updates or is removed.
        return function() {
            clearInterval(interval);
        };
    }, [started]);

    // handleStartPause groups the steps for the event or callback that invokes it.
    // The conditions below decide which actions run for that particular call.
    const handleStartPause = () => {
        setStarted(!started);
    };

    // Reset now uses the selected timer length instead of always using 10.
    const handleReset = () => {
        setStarted(false);
        setSeconds(selectedSeconds);
    };

    // This updates both the selected value and the visible timer.
    const handleSelect = (e) => {
        const value = parseInt(e.target.value, 10);

        setSelectedSeconds(value);
        setSeconds(value);
    };

    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');

    return (
        <div className="container mx-auto px-2 py-20">
            <select
                value={selectedSeconds}
                onChange={handleSelect}
                className="mb-4 p-2 border rounded"
                disabled={started}
            >
                <option value="10">10 seconds</option>
                <option value="30">30 seconds</option>
                <option value="60">1 minute</option>
                <option value="300">5 minutes</option>
                <option value="600">10 minutes</option>
                <option value="900">15 minutes</option>
                <option value="1500">25 minutes</option>
                <option value="1800">30 minutes</option>
                <option value="3600">1 hour</option>
            </select>

            <p className="text-lg text-gray-600">
                Time remaining: {mins}:{secs}
            </p>

            {seconds === 0 && (
                <p className="text-lg text-red-500">
                    Time's up!
                </p>
            )}

            <div>
                <button
                    className="p-2 bg-blue-500 text-white rounded w-24"
                    onClick={handleStartPause}
                >
                    {started ? 'Pause' : 'Start'}
                </button>

                <button
                    className="p-2 bg-gray-500 text-white rounded w-24 ml-4"
                    onClick={handleReset}
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default Timer;