import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
    const [bookings, setBookings] = useState([]);

    const addBooking = (slot) => {
        setBookings((prev) => [
            ...prev,
            {
                id: Date.now(),
                lab: slot.lab,
                date: slot.date,
                time: slot.time,
                status: "Booked",
            },
        ]);
    };

    const cancelBooking = (id) => {
        setBookings((prev) =>
            prev.map((b) =>
                b.id === id ? { ...b, status: "Cancelled" } : b
            )
        );
    };

    return (
        <BookingContext.Provider
            value={{ bookings, addBooking, cancelBooking }}
        >
            {children}
        </BookingContext.Provider>
    );
};

export const useBookings = () => useContext(BookingContext);
