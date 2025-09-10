'use client'

import Link from 'next/link';
import { useEffect, useState } from 'react';


export default function Layout({ children }) {
const [user, setUser] = useState(null);


useEffect(() => {
const data = localStorage.getItem('user');
if (data) setUser(JSON.parse(data));
}, []);


function logout() {
localStorage.removeItem('token');
localStorage.removeItem('user');
window.location.href = '/login';
}


return (
<div>
<nav className="bg-gray-800 p-4 text-white flex justify-between">
<div className="space-x-4">
<Link href="/">Home</Link>
{user?.role === 'admin' && <Link href="/admin">Admin</Link>}
</div>
<div>
{user ? (
<button onClick={logout}>Logout ({user.name})</button>
) : (
<>
<Link href="/login">Login</Link>
<Link href="/register" className="ml-4">Register</Link>
</>
)}
</div>
</nav>
<main className="p-6">{children}</main>
</div>
);
}