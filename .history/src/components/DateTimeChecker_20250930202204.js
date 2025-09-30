import React, { useState } from "react";
import "./DateTimeChecker.css";

const DateTimeChecker = () => {
  const [inputDate, setInputDate] = useState("");
  const [inputTime, setInputTime] = useState("");
  const [result, setResult] = useState(null);
  const [timezone, setTimezone] = useState("UTC");

  const timezones = [
    { value: "UTC", label: "UTC" },
    { value: "America/New_York", label: "New York (EST/EDT)" },
    { value: "America/Los_Angeles", label: "Los Angeles (PST/PDT)" },
    { value: "Europe/London", label: "London (GMT/BST)" },
    { value: "Europe/Paris", label: "Paris (CET/CEST)" },
    { value: "Asia/Tokyo", label: "Tokyo (JST)" },
    { value: "Asia/Ho_Chi_Minh", label: "Ho Chi Minh (ICT)" },
    { value: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
  ];

  const validateDateTime = () => {
    if (!inputDate) {
      setResult({ error: "Please enter a date" });
      return;
    }

    try {
      const dateTimeString = inputTime
        ? `${inputDate}T${inputTime}`
        : inputDate;
      const date = new Date(dateTimeString);

      if (isNaN(date.getTime())) {
        setResult({ error: "Invalid date or time format" });
        return;
      }

      const now = new Date();
      const timeDiff = date.getTime() - now.getTime();
      const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hoursDiff = Math.floor(Math.abs(timeDiff) / (1000 * 60 * 60));
      const minutesDiff = Math.floor(Math.abs(timeDiff) / (1000 * 60));

      let relativeTime = "";
      if (timeDiff > 0) {
        if (daysDiff > 0) {
          relativeTime = `${daysDiff} day(s) in the future`;
        } else if (hoursDiff > 0) {
          relativeTime = `${hoursDiff} hour(s) in the future`;
        } else if (minutesDiff > 0) {
          relativeTime = `${minutesDiff} minute(s) in the future`;
        } else {
          relativeTime = "Less than a minute in the future";
        }
      } else if (timeDiff < 0) {
        if (daysDiff < -1) {
          relativeTime = `${Math.abs(daysDiff)} day(s) ago`;
        } else if (hoursDiff > 0) {
          relativeTime = `${hoursDiff} hour(s) ago`;
        } else if (minutesDiff > 0) {
          relativeTime = `${minutesDiff} minute(s) ago`;
        } else {
          relativeTime = "Less than a minute ago";
        }
      } else {
        relativeTime = "Right now!";
      }

      setResult({
        isValid: true,
        originalDate: date,
        formattedDate: date.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        formattedTime: date.toLocaleTimeString("en-US", {
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        timestamp: date.getTime(),
        relativeTime: relativeTime,
        dayOfWeek: date.getDay(),
        dayOfYear: Math.floor(
          (date - new Date(date.getFullYear(), 0, 0)) / 86400000
        ),
        weekNumber: Math.ceil(
          ((date - new Date(date.getFullYear(), 0, 1)) / 86400000 + 1) / 7
        ),
        isWeekend: date.getDay() === 0 || date.getDay() === 6,
        timezoneName: timezone,
      });
    } catch (error) {
      setResult({ error: "Error processing date/time" });
    }
  };

  const convertTimezone = (date, targetTimezone) => {
    return new Date(date.toLocaleString("en-US", { timeZone: targetTimezone }));
  };

  const getCurrentTimeInTimezone = () => {
    const now = new Date();
    try {
      const timeInTz = now.toLocaleString("en-US", {
        timeZone: timezone,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      return timeInTz;
    } catch (error) {
      return "Invalid timezone";
    }
  };

  const clearForm = () => {
    setInputDate("");
    setInputTime("");
    setResult(null);
  };

  const setToNow = () => {
    const now = new Date();
    setInputDate(now.toISOString().split("T")[0]);
    setInputTime(now.toTimeString().split(" ")[0].substring(0, 5));
  };

  return (
    <div className="datetime-checker">
      <div className="checker-card">
        <h2>Date & Time Validator</h2>

        <div className="form-section">
          <div className="input-group">
            <label htmlFor="date-input">Date:</label>
            <input
              id="date-input"
              type="date"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              className="date-input"
            />
          </div>

          <div className="input-group">
            <label htmlFor="time-input">Time (Optional):</label>
            <input
              id="time-input"
              type="time"
              value={inputTime}
              onChange={(e) => setInputTime(e.target.value)}
              className="time-input"
            />
          </div>

          <div className="input-group">
            <label htmlFor="timezone-select">Timezone:</label>
            <select
              id="timezone-select"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="timezone-select"
            >
              {timezones.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>

          <div className="button-group">
            <button onClick={validateDateTime} className="btn btn-primary">
              Check Date & Time
            </button>
            <button onClick={setToNow} className="btn btn-secondary">
              Set to Now
            </button>
            <button onClick={clearForm} className="btn btn-clear">
              Clear
            </button>
          </div>
        </div>

        {result && (
          <div className="result-section">
            {result.error ? (
              <div className="error-message">
                <h3>❌ Error</h3>
                <p>{result.error}</p>
              </div>
            ) : (
              <div className="success-message">
                <h3>✅ Valid Date & Time</h3>
                <div className="result-grid">
                  <div className="result-item">
                    <strong>Date:</strong> {result.formattedDate}
                  </div>
                  <div className="result-item">
                    <strong>Time:</strong> {result.formattedTime}
                  </div>
                  <div className="result-item">
                    <strong>Relative Time:</strong> {result.relativeTime}
                  </div>
                  <div className="result-item">
                    <strong>Timestamp:</strong> {result.timestamp}
                  </div>
                  <div className="result-item">
                    <strong>Day of Year:</strong> {result.dayOfYear}
                  </div>
                  <div className="result-item">
                    <strong>Week Number:</strong> {result.weekNumber}
                  </div>
                  <div className="result-item">
                    <strong>Weekend:</strong> {result.isWeekend ? "Yes" : "No"}
                  </div>
                  <div className="result-item">
                    <strong>Timezone:</strong> {result.timezoneName}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="timezone-info">
          <h3>Current Time in Selected Timezone</h3>
          <div className="current-timezone-time">
            {getCurrentTimeInTimezone()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateTimeChecker;
