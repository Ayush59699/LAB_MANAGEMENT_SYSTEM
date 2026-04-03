import { useState } from "react";
// import "../../styles/LabList.css";

const LabList = () => {
    const [labs, setLabs] = useState([
        { id: 1, name: "DBMS Lab", capacity: 60, status: "Active" },
        { id: 2, name: "OS Lab", capacity: 50, status: "Maintenance" },
    ]);

    const updateStatus = (id, status) => {
        setLabs((prev) =>
            prev.map((lab) =>
                lab.id === id ? { ...lab, status } : lab
            )
        );
    };

    return (
        <div className="lab-page">
            <h2>Lab Management</h2>

            <table className="lab-table">
                <thead>
                    <tr>
                        <th>Lab Name</th>
                        <th>Capacity</th>
                        <th>Status</th>
                        <th>Change Status</th>
                    </tr>
                </thead>
                <tbody>
                    {labs.map((lab) => (
                        <tr key={lab.id}>
                            <td>{lab.name}</td>
                            <td>{lab.capacity}</td>
                            <td>{lab.status}</td>
                            <td>
                                <select
                                    value={lab.status}
                                    onChange={(e) =>
                                        updateStatus(lab.id, e.target.value)
                                    }
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Maintenance">Maintenance</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LabList;
