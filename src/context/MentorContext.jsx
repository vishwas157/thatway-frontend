import { createContext, useState, useEffect } from "react";
import axiosClient from "../utils/axiosClient";

export const MentorContext = createContext();

export function MentorProvider({ children }) {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadMentors = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/mentors");
      setMentors(res.data.mentors || []);
    } catch (err) {
      console.error("Mentor Load Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMentors();
  }, []);

  return (
    <MentorContext.Provider value={{ mentors, loading, loadMentors }}>
      {children}
    </MentorContext.Provider>
  );
}
