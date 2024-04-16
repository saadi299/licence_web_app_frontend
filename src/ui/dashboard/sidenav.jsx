// components/Sidebar.js

import Link from 'next/link';

const SideNav = () => {
  return (
    <div style={{ width: '100%', backgroundColor: 'red', padding: '20px' }}>
      <h2>Sidebar</h2>
      <ul>
        <li>
          <Link href="/dashboard">
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/profile">
            Profile
          </Link>
        </li>
        {/* Add more navigation links here */}
      </ul>
    </div>
  );
};

export default SideNav;
