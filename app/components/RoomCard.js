import Link from 'next/link';


export default function RoomCard({ room }) {
return (
<div className="border rounded-lg shadow p-4">
<img src={room.images?.[0] || '/images/default-room.jpg'} alt={room.name} className="rounded mb-4" />
<h2 className="text-xl font-semibold">{room.name}</h2>
<p className="text-gray-600">Ksh {room.pricePerNight} / night</p>
<Link href={`/rooms/${room._id}`} className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded">
View
</Link>
</div>
);
}