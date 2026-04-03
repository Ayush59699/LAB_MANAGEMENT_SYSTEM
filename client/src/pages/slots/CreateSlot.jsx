import { useState } from "react";
import { useSlots } from "../../context/SlotContext";
import { useNavigate } from "react-router-dom";
import "../../styles/CreateSlot.css";

const CreateSlot = () => {
    const { addSlot } = useSlots();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        lab: "",
        date: "",
        time: "",
        capacity: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addSlot(form);
        setTimeout(() => {
            navigate("/teacher/dashboard"); // redirect here
        }, 300);
    };

    return (
        <div className="create-slot-page">
            <h2>Create Lab Slot</h2>

            <form className="slot-form" onSubmit={handleSubmit}>
                <input
                    name="lab"
                    placeholder="Lab Name"
                    value={form.lab}
                    onChange={handleChange}
                    required
                />
                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                />
                <input
                    name="time"
                    placeholder="10:00 - 12:00"
                    value={form.time}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="capacity"
                    placeholder="Capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Create Slot</button>
            </form>
        </div>
    );
};

export default CreateSlot;