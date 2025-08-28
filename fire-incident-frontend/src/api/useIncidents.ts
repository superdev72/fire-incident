import axios from "axios";
import { useState, useEffect } from "react";

export interface Incident {
  id: number;
  title: string;
  description?: string;
  incident_type: string;
  location?: string;
  image?: string;
  created_at: string;
}

const API_URL = "http://localhost:8000/api/incidents";

export const useIncidents = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(false);

  // GET incidents
  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Incident[]>(API_URL);
      setIncidents(res.data);
    } catch (err) {
      console.error("Error fetching incidents:", err);
    } finally {
      setLoading(false);
    }
  };

  // POST incident
  const createIncident = async (formData: FormData) => {
    try {
      await axios.post(API_URL, formData);
      await fetchIncidents(); // refresh list
    } catch (err) {
      console.error("Error creating incident:", err);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  return { incidents, loading, fetchIncidents, createIncident };
};
