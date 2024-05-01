"use client";
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import styles from "./page.module.css";
import { useEffect, useState, useRef } from "react";
import usersData from "../../../../../../public/data/usersData.json";
// import Image from "next/image";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import IsAuth from "../../../../../../utils/isAuth";



const getMuiTheme = () =>
        createTheme({
            components: {
                MUIDataTablePagination: {
                    styleOverrides: {
                        root: {
                            color: "#000",

                            borderTop: "none",
                            boxShadow: "none",
                            textAlign: "center",
                        },
                        toolbar: {
                            width: "100%",
                            display: "flex",
                            justifyContent: "flex-start",
                        },
                        navContainer: {
                            justifyContent: "flex-start",
                        },
                        active: {
                            color: "#fff",
                        },
                    },
                },
            },
        });

const ArchivedIndividualApplicantsList = () => {
    const [tablelData, setTableData] = useState([]);
    const [data, setData] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [showDropdownMonth, setShowDropdownMonth] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState(null);
    const dropdownRef = useRef(null);
    
    const toggleDropdownMonth = () => {
        setShowDropdownMonth(!showDropdownMonth);
    };

    const toggleMonthSelect = (month) => {
        setSelectedMonth(month);
        setShowDropdownMonth(false);
    };

    useEffect(() => {
        const closeDropdownMonth = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowDropdownMonth(false);
            }
        };

        document.addEventListener("mousedown", closeDropdownMonth);

        return () => {
            document.removeEventListener("mousedown", closeDropdownMonth);
        };
    }, []);
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    useEffect(() => {
        setTableData(usersData.map((user) => ({ ...user })));
        setData(usersData.map((user) => ({ ...user })));
    }, []);

    const viewDetailsData = (index) => {
        setSelectedRow(index);
        setDetailsModalOpen(true);
    };

    const closeDetailsModal = () => {
        setSelectedRow(null);
        setDetailsModalOpen(false);
    };

    const deleteRow = (index) => {
        const newData = [...data];
        newData.splice(index, 1);
        setData(newData);
        setSelectedRow(null);
    };

    const getStatusCellStyle = (status) => {
        let backgroundColor, fontColor;

        switch (status) {
            case "Archived":
                backgroundColor = "#FFDDDD";
                fontColor = "#AA4545";
                break;
            case "Unprocessed":
                backgroundColor = "#F2ECFF";
                fontColor = "#8A45AA";
                break;
            case "Send 1":
                backgroundColor = "#E8FFEE";
                fontColor = "#45AA6D";
                break;
            case "Send 2":
                backgroundColor = "#B8FFCC";
                fontColor = "#45AA6D";
                break;
            default:
                backgroundColor = "inherit";
                fontColor = "inherit";
        }

        return {
            backgroundColor,
            color: fontColor,
            // padding: "5px 10px",
            borderRadius: "5px",
        };
    };

    const columns = [
        {
            name: "name",
            label: "Name",
        },
        {
            name: "preferredName",
            label: "Preferred Name",
        },
        {
            name: "licence",
            label: "Licence",
        },
        {
            name: "status",
            label: "Status",

            options: {
                customBodyRender: (value) => {
                    return <div style={getStatusCellStyle(value)}>{value}</div>;
                },
            },
        },
        {
            name: "street",
            label: "Address",
        },
        {
            name: "suburb",
            label: "Suburb",
        },
        {
            name: "city",
            label: "City",
        },
        {
            name: "postCode",
            label: "Post Code",
        },
        {
            name: "date_first_listed_on_website",
            label: "Date First Listed on",
        },

        {
            name: "action",
            label: "Action",
            options: {
                customBodyRender: (value, tableMeta) => {
                    return (
                        <div className={styles["action_icon"]}>
                            <InfoIcon
                                onClick={() =>
                                    viewDetailsData(tableMeta.rowIndex)
                                }
                                style={{ color: "#9B45BD", cursor: "pointer" }}
                            />

                            <DeleteIcon
                                onClick={() => deleteRow(tableMeta.rowIndex)}
                                style={{ color: "#C35F4F", cursor: "pointer" }}
                            />
                        </div>
                    );
                },
            },
        },
    ];
    const CustomToolbar = () => (
        <>
            <button
                className={styles["dropdown_month"]}
                onClick={toggleDropdownMonth}
            >
                <p>{selectedMonth ? selectedMonth : "Monthly"}</p>

                {showDropdownMonth ? (
                    <KeyboardArrowUpIcon />
                ) : (
                    <KeyboardArrowDownIcon />
                )}
            </button>
            {showDropdownMonth && (
                <div
                    ref={dropdownRef}
                    className={styles["dropdown_month_select_section"]}
                >
                    {months.map((month, index) => (
                        <div
                            key={index}
                            className={styles["dropdown_item"]}
                            onClick={() => toggleMonthSelect(month)}
                        >
                            {month}
                        </div>
                    ))}
                </div>
            )}
        </>
    );

    const options = {
        filterType: "checkbox",
        download: true,
        print: true,
        search: true,
        pagination: true,
        viewColumns: true,
        customToolbar: () => <CustomToolbar />,
        customToolbarSelect: (selectedRows, displayData, setSelectedRows) => {
            return (
                <div className={styles["gift_selection"]}>
                    <DeleteIcon
                        style={{ color: "#C35F4F", cursor: "pointer" }}
                        onClick={() => {
                            const selectedIndexes = Object.keys(
                                selectedRows.data
                            );
                            deleteRow(selectedIndexes[0]);
                            setSelectedRows([]);
                            const selectedIds = selectedRows.data.map((row) =>
                                parseInt(data[row.index].id)
                            );
                            console.log(
                                "delete ids=" +
                                    "[" +
                                    selectedIds.join(",") +
                                    "]"
                            );
                            window.alert(
                                "Delete ids=[" + selectedIds.join(",") + "]"
                            );
                        }}
                    />

                    <AttachEmailIcon
                        style={{ color: "#004F6E", cursor: "pointer" }}
                        onClick={() => {
                            const selectedIds = selectedRows.data.map((row) =>
                                parseInt(data[row.index].id)
                            );
                            setSelectedRows([]);
                            console.log(
                                "gift ids=" + "[" + selectedIds.join(",") + "]"
                            );
                            window.alert(
                                "Gift sent to ids=[" +
                                    selectedIds.join(",") +
                                    "]"
                            );
                        }}
                    />
                </div>
            );
        },
    };

    return (
        <div className={styles["table"]}>
            <div className={styles["main_table"]}>
                <ThemeProvider theme={getMuiTheme()}>
                    <MUIDataTable
                        data={data.map((item) => [
                            item.name,
                            item.preferredName,
                            item.licence,
                            item.status,
                            item.street,
                            item.suburb,
                            item.city,
                            item.postCode,
                            item.date_first_listed_on_website,
                            item.action,
                        ])}
                        columns={columns}
                        options={options}
                        className={styles["custom_table"]}
                    />
                    {/* <div
                        style={{
                            width: "100%",
                            height: "100%",
                            background: "yellow",
                            textAlign: "center",
                            color: "black",
                        }}
                    >
                        Individual Page
                    </div> */}

                    {detailsModalOpen && (
                        <div
                            className={styles["custom_modal_container"]}
                            onClick={closeDetailsModal}
                        >
                            <div className={styles["custom_modal"]}>
                                <div className={styles["modal_header"]}>
                                    <h2>Details</h2>

                                    <p
                                        onClick={closeDetailsModal}
                                        className={styles["close_button"]}
                                    >
                                        &#215;
                                    </p>
                                </div>
                                <div className={styles["modal_content"]}>
                                    {selectedRow !== null && (
                                        <div>
                                            <div
                                                className={
                                                    styles[
                                                        "user_licence_status"
                                                    ]
                                                }
                                            >
                                                <p>
                                                    {data[selectedRow].licence}
                                                </p>
                                                <p>
                                                    {data[selectedRow].status}
                                                </p>
                                            </div>
                                            <h3 className={styles["user_name"]}>
                                                {data[selectedRow].name}
                                            </h3>
                                            <div
                                                className={
                                                    styles["user_address"]
                                                }
                                            >
                                                <p>
                                                    {data[selectedRow].street}
                                                </p>
                                                <p>
                                                    {data[selectedRow].suburb},
                                                    {data[selectedRow].city}
                                                </p>
                                            </div>
                                            <div
                                                className={
                                                    styles["user_activity"]
                                                }
                                            >
                                                <p>Activity</p>
                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Date First Listed on:</p>
                                                    <p>
                                                        {
                                                            data[selectedRow]
                                                                .date_first_listed_on_website
                                                        }
                                                    </p>
                                                </div>

                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 1:</p>
                                                    <p>17-02-2022</p>
                                                </div>

                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 2 :</p>
                                                    <p>19-02-2022</p>
                                                </div>
                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 3:</p>
                                                    <p>17-02-2023</p>
                                                </div>
                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 4:</p>
                                                    <p>17-05-2023</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </ThemeProvider>
            </div>
        </div>
    );
}

export default IsAuth(ArchivedIndividualApplicantsList)
