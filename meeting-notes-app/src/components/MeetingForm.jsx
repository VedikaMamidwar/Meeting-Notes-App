
import React, { useState } from "react";

function MeetingForm({ onAddMeeting }) {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [notes, setNotes] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !date || !notes) {
            alert("Please fill all fields");
            return;
        }

        const newMeeting = {
            id: Date.now(),
            title,
            date,
            notes,
        };

        onAddMeeting(newMeeting);

        setTitle("");
        setDate("");
        setNotes("");
    };

    return (
        <div className="meeting-form">
            <h2>Add New Meeting</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Meeting Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <textarea
                    placeholder="Write meeting notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows="4"
                />

                <button type="submit">Add Meeting</button>
            </form>
        </div>
    );
}

export default MeetingForm;
