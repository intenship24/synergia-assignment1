const express = require("express");
const app = express();


app.use(express.json());


let bookings = [
  { id: 1, name: "Megha", email: "megha@example.com", event: "AI Workshop" },
  { id: 2, name: "Rahul", email: "rahul@example.com", event: "Hackathon" },
];


app.get("/", (req, res) => {
  res.send("Welcome to Synergia Event Booking API 🎉");
});



app.get("/api/bookings", (req, res) => {
  res.status(200).json(bookings);
});


app.post("/api/bookings", (req, res) => {
  const { name, email, event } = req.body;

  if (!name || !email || !event) {
    return res.status(400).json({ message: "Please provide name, email, and event." });
  }

  const newBooking = {
    id: bookings.length ? bookings[bookings.length - 1].id + 1 : 1,
    name,
    email,
    event,
  };

  bookings.push(newBooking);
  res.status(201).json({ message: "Booking created successfully!", booking: newBooking });
});


app.get("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found!" });
  }

  res.status(200).json(booking);
});


app.put("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found!" });
  }

  const { name, email, event } = req.body;
  if (name) booking.name = name;
  if (email) booking.email = email;
  if (event) booking.event = event;

  res.status(200).json({ message: "Booking updated successfully!", booking });
});


app.delete("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bookings.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Booking not found!" });
  }

  bookings.splice(index, 1);
  res.status(200).json({ message: "Booking cancelled successfully!" });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
