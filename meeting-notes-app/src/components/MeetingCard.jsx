
import React from "react";

function MeetingCard({ meeting, onDelete }) {
    return (
        <div className="meeting-card">
            <h3>{meeting.title}</h3>

            <p className="meeting-date">
                Date: {meeting.date}
            </p>

            <p className="meeting-notes">
                {meeting.notes}
            </p>

            <button
                className="delete-btn"
                onClick={() => onDelete(meeting.id)}
            >
                Delete
            </button>
        </div>
    );
}

export default MeetingCard;
