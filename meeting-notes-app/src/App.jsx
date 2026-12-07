
import React, { useState, useEffect } from "react";
import MeetingForm from "./components/MeetingForm";
import MeetingList from "./components/MeetingList";
import "./App.css";

function App() {
  // Load meetings from localStorage
  const [meetings, setMeetings] = useState(() => {
    try {
      const savedMeetings = localStorage.getItem("meetings");
      return savedMeetings ? JSON.parse(savedMeetings) : [];
    } catch {
      return [];
    }
  });

  // Search state
  const [search, setSearch] = useState("");

  // Save meetings whenever the list changes
  useEffect(() => {
    localStorage.setItem("meetings", JSON.stringify(meetings));
  }, [meetings]);

  // Add Meeting
  const addMeeting = (newMeeting) => {
    setMeetings((prevMeetings) => [...prevMeetings, newMeeting]);
  };

  // Delete Meeting
  const deleteMeeting = (id) => {
    setMeetings((prevMeetings) =>
      prevMeetings.filter((meeting) => meeting.id !== id)
    );
  };

  // Search meetings by title
  const filteredMeetings = meetings.filter((meeting) =>
    meeting.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Meeting Notes App</h1>
      <p>Manage your meetings and notes easily.</p>

      <MeetingForm onAddMeeting={addMeeting} />

      <div className="search-container">
        <h2>Search Meetings</h2>

        <input
          type="text"
          placeholder="Search by meeting title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <MeetingList
        meetings={filteredMeetings}
        onDelete={deleteMeeting}
      />
    </div>
  );
}

export default App;
