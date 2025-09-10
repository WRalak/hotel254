'use client';
import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import RoomCard from "./components/RoomCard";

export default function HomePage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch("/api/rooms");
        const data = await res.json();
        setRooms(data);
      } catch (err) {
        console.error("Failed to load rooms:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6 text-center">Welcome to Serena Hotel</h1>

      {loading ? (
        <p className="text-center">Loading rooms...</p>
      ) : rooms.length === 0 ? (
        <p className="text-center">No rooms available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <RoomCard key={room._id} room={room} />
          ))}
        </div>
      )}
    </Layout>
  );
}
