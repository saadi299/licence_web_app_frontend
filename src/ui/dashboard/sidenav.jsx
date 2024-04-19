
"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import styles from "./sidenav.module.css";
import Image from 'next/image';

const SideNav = () => {
  const [showList, setShowList] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false); 

  const toggleList = () => {
    setShowList(!showList);
  }

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  }

  const handleMouseEnter = () => {
    if (isCollapsed) {
      setIsHovered(true);
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false);
  }

  return (
    <div className={`${styles['navbar_container']} ${isCollapsed ? styles['collapsed'] : ''}`}
        >
      <div className={styles['hamburger_title']} onClick={toggleSidebar}>

      <Image
          src="/logo.png"
          width={50}
          height={40}
          className={isCollapsed ? styles['hidden'] : ''}
        />


        <Image
          src="/hamb.png"
          width={30}
          height={30}
          className={styles['bars']}
        />
        
      </div>
      <ul>
        <div>
          <Link href="/dashboard" className={styles['main_menu']}>
            <Image src="/Dashboard.png" width={30} height={30} alt="" />
            <p className={isCollapsed ? styles['hidden'] : ''}>Dashboard</p>
          </Link>
        </div>
      </ul>
      <ul>
        <div>
          <Link href="/categories" className={styles['main_menu']}>
            <Image src="/Categories.png" width={30} height={30} alt="" />
            <p className={isCollapsed ? styles['hidden'] : ''}>Categories</p>
          </Link>
        </div>
      </ul>
      <ul className={styles['list_link']}  onMouseEnter={handleMouseEnter}
         onMouseLeave={handleMouseLeave}>
        <div onClick={toggleList} className={styles['main_menu']}>
          <Image src="/List.png" width={30} height={30} alt="" />
          <p className={isCollapsed ? styles['hidden'] : ''}>List</p>
        </div>
        {showList && (
          <div className={isCollapsed ? styles['hidden'] : ''}>
            <li className={styles['all_list_link']}>All</li>
            <li>Unprocessed</li>
            <li>Send</li>
            <li>Archived</li>
          </div>
        )}
       
        <div className={`${styles['submenu_on_toggle']} ${isCollapsed && isHovered ? '' : styles['hidden']}`}>
          <li>All</li>
          <li>Unprocessed</li>
          <li>Send</li>
          <li>Archived</li>
        </div>
      </ul>
      <ul>
        <div>
          <Link href="/settings" className={styles['main_menu']}>
            <Image src="/Settings.png" width={30} height={30} alt="" />
            <p className={isCollapsed ? styles['hidden'] : ''}>Settings</p>
          </Link>
        </div>
      </ul>
    </div>
  );
};

export default SideNav;
