const BookSlot = () => {
    const handleBooking = () => {
        alert("Slot booked successfully!");
    };

    return (
        <div className="container">
            <h2>Book Slot</h2>
            <p>Confirm your booking</p>

            <button onClick={handleBooking}>Confirm Booking</button>
        </div>
    );
};

export default BookSlot;
