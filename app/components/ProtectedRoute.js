import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';


export default function ProtectedRoute({ children, role }) {
const [authorized, setAuthorized] = useState(false);
const router = useRouter();


useEffect(() => {
const token = localStorage.getItem('token');
const user = localStorage.getItem('user');
if (!token || !user) {
router.push('/login');
return;
}
const parsed = JSON.parse(user);
if (role && parsed.role !== role) {
router.push('/');
return;
}
setAuthorized(true);
}, [router, role]);


if (!authorized) return null;
return <>{children}</>;
}