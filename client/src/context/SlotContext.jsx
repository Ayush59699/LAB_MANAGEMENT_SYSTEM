import { createContext, useContext, useState } from "react";

const SlotContext = createContext();

export const SlotProvider = ({ children }) => {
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

    const bookSlot = (slotId) => {
        setSlots((prev) =>
            prev.map((slot) =>
                slot.id === slotId && slot.booked < slot.capacity
                    ? { ...slot, booked: slot.booked + 1 }
                    : slot
            )
        );
    };

    const cancelSlotBooking = (slotId) => {
        setSlots((prev) =>
            prev.map((slot) =>
                slot.id === slotId && slot.booked > 0
                    ? { ...slot, booked: slot.booked - 1 }
                    : slot
            )
        );
    };

    const addSlot = (newSlot) => {
        setSlots((prev) => [
            ...prev,
            { ...newSlot, id: Date.now(), booked: 0 },
        ]);
    };

    return (
        <SlotContext.Provider value={{ slots, bookSlot, cancelSlotBooking, addSlot }}>
            {children}
        </SlotContext.Provider>
    );
};

export const useSlots = () => useContext(SlotContext);
