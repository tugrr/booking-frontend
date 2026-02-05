import { Routes, Route, NavLink } from "react-router-dom";
import CreateBooking from "./pages/CreateBooking";
import BookingList from "./pages/BookingList";
import BookingDetails from "./pages/BookingDetails";

function Pill({ to, children }) {
  return (
    <NavLink
      to={to}
      className="pill"
      style={({ isActive }) => ({
        outline: isActive ? "2px solid rgba(110,231,255,.45)" : "none",
        background: isActive ? "rgba(110,231,255,.10)" : undefined,
      })}
    >
      {children}
    </NavLink>
  );
}

export default function App() {
  return (
    <div className="container">
      <div className="topbar">
        <div className="brand">
          <div className="logo" />
          <div>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Booking</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              Laravel + React UI
            </div>
          </div>
        </div>

        <div className="nav">
          <Pill to="/">Создать бронь</Pill>
          <Pill to="/bookings">Список</Pill>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<CreateBooking />} />
        <Route path="/bookings" element={<BookingList />} />
        <Route path="/bookings/:id" element={<BookingDetails />} />
      </Routes>
    </div>
  );
}
