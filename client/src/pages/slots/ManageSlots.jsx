import { useSlots } from "../../context/SlotContext";
import "../../styles/ManageSlots.css";
const ManageSlots = () => {
    const { slots } = useSlots();

    return (
        <div className="manage-slot-page">
            <h2>Manage Lab Slots</h2>

            {slots.length === 0 ? (
                <p>No slots created yet.</p>
            ) : (
                <table className="slot-table">
                    <thead>
                        <tr>
                            <th>Lab</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Capacity</th>
                            <th>Booked</th>
                        </tr>
                    </thead>
                    <tbody>
                        {slots.map((slot) => (
                            <tr key={slot.id}>
                                <td>{slot.lab}</td>
                                <td>{slot.date}</td>
                                <td>{slot.time}</td>
                                <td>{slot.capacity}</td>
                                <td>{slot.booked}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManageSlots;
