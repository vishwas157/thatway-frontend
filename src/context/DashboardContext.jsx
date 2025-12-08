import { createContext, useState, useEffect } from "react";
import axiosClient from "../utils/axiosClient";

export const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem("thatway_userId");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get(`/dashboard/${userId}`);
      setBookings(res.data.bookings || []);
    } catch (err) {
      console.error("Dashboard load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) loadDashboard();
  }, []);

  return (
    <DashboardContext.Provider value={{ bookings, loading, loadDashboard }}>
      {children}
    </DashboardContext.Provider>
  );
}
