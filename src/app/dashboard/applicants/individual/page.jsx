"use client";
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import usersData from "../../../../../public/data/usersData.json";
import GiftIcon from "@mui/icons-material/Redeem";
import Image from "next/image";

export default function page() {
    const getMuiTheme = () => createTheme({});
    const [originalData, setOriginalData] = useState([]);
    const [data, setData] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        setOriginalData(usersData.map((user) => ({ ...user })));
        setData(usersData.map((user) => ({ ...user })));
    }, []);

    const handleViewDetails = (index) => {
        setSelectedRow(index);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setSelectedRow(null);
        setModalOpen(false);
    };

    const handleDelete = (index) => {
        const newData = [...data];
        newData.splice(index, 1);
        setData(newData);
        setSelectedRow(null);
    };

    const handleDeleteRow = (index) => {
        const newData = [...data];
        newData.splice(index, 1);
        setData(newData);
        setSelectedRow(null);
    };

    const getCellStyle = (status) => {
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
            padding: "5px 10px",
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
                    return <div style={getCellStyle(value)}>{value}</div>;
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
                            <div
                                onClick={() =>
                                    handleViewDetails(tableMeta.rowIndex)
                                }
                            >
                                <Image
                                    src="/images/View.png"
                                    width={22}
                                    height={20}
                                    alt="details"
                                />
                            </div>

                            {/* <div>
                                <Image
                                    src="/images/Edit.png"
                                    width={20}
                                    height={20}
                                    alt="edit"
                                />
                            </div> */}

                            <div
                                onClick={() =>
                                    handleDeleteRow(tableMeta.rowIndex)
                                }
                            >
                                <Image
                                    src="/images/Delete.png"
                                    width={14}
                                    height={18}
                                    alt="delete"
                                />
                            </div>
                        </div>
                    );
                },
            },
        },
    ];

    const options = {
        filterType: "checkbox",
        download: true,
        print: true,
        search: true,
        viewColumns: true,
        customToolbarSelect: (selectedRows, displayData, setSelectedRows) => {
            return (
                <div className={styles["gift_selection"]}>
                    <div
                        onClick={() => {
                            const selectedIndexes = Object.keys(
                                selectedRows.data
                            );
                            handleDelete(selectedIndexes[0]);
                            setSelectedRows([]);
                            const selectedIds = selectedIndexes.map((index) =>
                                parseInt(data[index].id)
                            );
                            console.log(
                                "ids=" + "[" + selectedIds.join(",") + "]"
                            );
                            window.alert(
                                "Delete ids=[" + selectedIds.join(",") + "]"
                            );
                        }}
                    >
                        <Image
                            src="/images/Delete.png"
                            width={14}
                            height={18}
                            alt="delete"
                        />
                    </div>
                    <GiftIcon
                        style={{ color: "green", cursor: "pointer" }}
                        onClick={() => {
                            const selectedIndexes = Object.keys(
                                selectedRows.data
                            );
                            const selectedIds = selectedIndexes.map((index) =>
                                parseInt(data[index].id)
                            );
                            console.log(
                                "ids=" + "[" + selectedIds.join(",") + "]"
                            );
                            window.alert(
                                "Gift sent to ids=[" +
                                    selectedIds.join(",") +
                                    "]"
                            );
                            // setSelectedRows([]);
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
                    <div
                        style={{
                            width: "100%",
                            height: "100%",
                            background: "yellow",
                            textAlign: "center",
                            color: "black",
                        }}
                    >
                        Individual Page
                    </div>

                    {modalOpen && (
                        <div
                            className={styles["custom_modal_container"]}
                            onClick={handleCloseModal}
                        >
                            <div className={styles["custom_modal"]}>
                                <div className={styles["modal_header"]}>
                                    <h2>Details</h2>

                                    <p
                                        onClick={handleCloseModal}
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
