"use client";
import React, { useState } from "react";
import Link from "next/link";
import styles from "./sidenav.module.css";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const SideNav = ({ closeSidebar }) => {
  const [showListLink, setShowListLink] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    handleCloseSidebar();
  };

  const toggleListLink = () => {
    setShowListLink(!showListLink);
  };

  const handleCloseSidebar = () => {
    if (closeSidebar) {
      closeSidebar();
    }
  };

  return (
    <div className={styles["navbar_container"]}>
      <div className={styles["logo"]} onClick={handleCloseSidebar}>
        <Link href="/">
          <Image
            src="/images/Logoicon.png"
            width={130}
            height={30}
            alt="ico"
            layout="responsive"
          />
        </Link>
      </div>

      <div className={styles["main_menu_container"]}>
        <ul className={selectedItem === "dashboard" ? styles.selected : ""}>
          <div onClick={() => handleItemClick("dashboard")}>
            <Link href="/dashboard" className={styles["main_menu"]}>
              <div className={styles["menu_icon"]}>
                <Image
                  src="/images/Dashboard.png"
                  width={30}
                  height={30}
                  alt=""
                  layout="responsive"
                />
              </div>
              <p>Dashboard</p>
            </Link>
          </div>
        </ul>
        <ul className={selectedItem === "users" ? styles.selected : ""}>
          <div onClick={() => handleItemClick("users")}>
            <Link href="/users" className={styles["main_menu"]}>
              <div className={styles["menu_icon"]}>
                <Image
                  src="/images/Categories.png"
                  width={30}
                  height={30}
                  alt=""
                  layout="responsive"
                />
              </div>
              <p>Users</p>
            </Link>
          </div>
        </ul>

        <ul
          className={`${styles["list_link"]} ${
            selectedItem === "individual-applicants" ? styles.selected : ""
          }`}
          onClick={() => handleItemClick("individual-applicants")}
        >
          <div className={styles["list_menu"]} onClick={toggleListLink}>
            <div className={styles["menu_icon"]}>
              <Image
                src="/images/List.png"
                width={30}
                height={30}
                alt=""
                layout="responsive"
              />
            </div>
            <p>Individual Applicants</p>
          </div>
          <div className={styles["arrow_icon"]} onClick={toggleListLink}>
            {showListLink ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </div>
          {showListLink && (
            <div className={styles["list_item"]} onClick={handleCloseSidebar}>
              <Link href="/dashboard/applicants/individual/all">All</Link>

              <Link href="/dashboard/applicants/individual/unprocessed">
                Unprocessed
              </Link>

              <Link href="/dashboard/applicants/individual/sent">Sent</Link>

              <Link href="/dashboard/applicants/individual/unreachable">
                Unreachable
              </Link>

              <Link href="/dashboard/applicants/individual/archived">
                Archived
              </Link>

              <Link href="/dashboard/applicants/individual/history">
                History
              </Link>
            </div>
          )}
        </ul>

        <ul className={selectedItem === "settings" ? styles.selected : ""}>
          <div onClick={() => handleItemClick("settings")}>
            <Link
              href="/dashboard/applicants/individual/all"
              className={styles["main_menu"]}
            >
              <div className={styles["menu_icon"]}>
                <Image
                  src="/images/Settings.png"
                  width={30}
                  height={30}
                  alt=""
                  layout="responsive"
                />
              </div>
              <p>Settings</p>
            </Link>
          </div>
        </ul>
       
       
        
      </div>
    </div>
  );
};

export default SideNav;
