
import React from "react";
import MeetingCard from "./MeetingCard";

function MeetingList({ meetings, onDelete }) {
    return (
        <div className="meeting-list">
            <h2>Saved Meetings</h2>

            {meetings.length === 0 ? (
                <p>No meetings found. Add your first meeting!</p>
            ) : (
                meetings.map((meeting) => (
                    <MeetingCard
                        key={meeting.id}
                        meeting={meeting}
                        onDelete={onDelete}
                    />
                ))
            )}
        </div>
    );
}

export default MeetingList;
