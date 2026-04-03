import { useState } from "react";
import { useBookings } from "../../context/BookingContext";
import "../../styles/SlotList.css";

const SlotList = () => {
    const { addBooking } = useBookings();

    const [slots, setSlots] = useState([
        {
            id: 1,
            lab: "DBMS Lab",
            date: "2026-03-01",
            time: "10:00 - 12:00",
            capacity: 30,
            booked: 20,
        },
        {
            id: 2,
            lab: "OS Lab",
            date: "2026-03-02",
            time: "14:00 - 16:00",
            capacity: 25,
            booked: 25,
        },
    ]);

    const handleBook = (slotId) => {
        setSlots((prev) =>
            prev.map((slot) =>
                slot.id === slotId && slot.booked < slot.capacity
                    ? { ...slot, booked: slot.booked + 1 }
                    : slot
            )
        );

        const bookedSlot = slots.find((s) => s.id === slotId);
        addBooking(bookedSlot);
    };

    return (
        <div className="slot-page">
            <h2>Available Lab Slots</h2>

            <div className="slot-grid">
                {slots.map((slot) => {
                    const available = slot.capacity - slot.booked;

                    return (
                        <div key={slot.id} className="slot-card">
                            <h3>{slot.lab}</h3>
                            <p><strong>Date:</strong> {slot.date}</p>
                            <p><strong>Time:</strong> {slot.time}</p>
                            <p><strong>Available Seats:</strong> {available}</p>

                            <button
                                className={available === 0 ? "btn-disabled" : "btn-book"}
                                disabled={available === 0}
                                onClick={() => handleBook(slot.id)}
                            >
                                {available === 0 ? "Full" : "Book Slot"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SlotList;
