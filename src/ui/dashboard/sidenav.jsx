"use client";
import React, { useState } from "react";
import Link from "next/link";
import styles from "./sidenav.module.css";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const SideNav = ({ toggleSidebar }) => {
  const [showListLink, setShowListLink] = useState(false);

  const toggleListLink = () => {
    setShowListLink(!showListLink);
  };

  return (
    <div className={styles["navbar_container"]}>
      <div className={styles["logo"]}>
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

      <ul>
        <div className={styles["main_menu"]}>
          <Link href="/dashboard">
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
      <ul>
        <div className={styles["main_menu"]}>
          <Link href="/users">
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
      <ul className={styles["list_link"]}>
        <div onClick={toggleListLink} className={styles["list_menu"]}>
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
          <div className={styles["list_item"]}>
            <li>
              <Link href="/dashboard/applicants/individual/all">All</Link>
            </li>
            <li>
              <Link href="/dashboard/applicants/individual/unprocessed">
                Unprocessed
              </Link>
            </li>
            <li>
              <Link href="/dashboard/applicants/individual/sent">Sent</Link>
            </li>
            <li>
              <Link href="/dashboard/applicants/individual/unreachable">
                Unreachable
              </Link>
            </li>
            <li>
              <Link href="/dashboard/applicants/individual/archived">
                Archived
              </Link>
            </li>
            <li>
              <Link href="/dashboard/applicants/individual/history">
                History
              </Link>
            </li>
          </div>
        )}
      </ul>
      <ul>
        <div className={styles["main_menu"]}>
          <Link href="/settings">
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
  );
};

export default SideNav;
