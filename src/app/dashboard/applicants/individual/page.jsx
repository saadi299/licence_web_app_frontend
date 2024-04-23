"use client";
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import usersData from "../../../../../public/data/usersData.json";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import GiftIcon from "@mui/icons-material/Redeem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";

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
                        <>
                            <VisibilityIcon
                                style={{
                                    color: "blue",
                                    marginRight: "5px",
                                    cursor: "pointer",
                                }}
                                onClick={() =>
                                    handleViewDetails(tableMeta.rowIndex)
                                }
                            />
                            <EditIcon
                                style={{
                                    color: "blue",
                                    marginRight: "5px",
                                    cursor: "pointer",
                                }}
                            />
                            <DeleteIcon
                                style={{ color: "red", cursor: "pointer" }}
                                onClick={() =>
                                    handleDeleteRow(tableMeta.rowIndex)
                                }
                            />
                        </>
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
                <div>
                    <DeleteIcon
                        style={{
                            color: "red",
                            marginRight: "5px",
                            cursor: "pointer",
                        }}
                        onClick={() => {
                            const selectedIndexes = Object.keys(
                                selectedRows.data
                            );
                            handleDelete(selectedIndexes[0]);
                            setSelectedRows([]);
                        }}
                    />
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
                    {/*  */}
                    <Dialog
                        open={modalOpen}
                        onClose={handleCloseModal}
                        className={styles["modal_container"]}
                    >
                        <DialogContent className={styles["details_modal"]}>
                            <DialogTitle className={styles["modal_header"]}>
                                Details
                                <Button
                                    onClick={handleCloseModal}
                                    className={styles["close_details_modal"]}
                                >
                                    &#215;
                                </Button>
                            </DialogTitle>
                            {selectedRow !== null && (
                                <div className={styles["modal_content"]}>
                                    <div className={styles["status_bar"]}>
                                        <p>{data[selectedRow].licence}</p>
                                        <p>{data[selectedRow].status}</p>
                                    </div>
                                    <h1> {data[selectedRow].name}</h1>
                                    <div className={styles["user_address"]}>
                                        <p>{data[selectedRow].street}</p>
                                        <div
                                            className={
                                                styles["details_address"]
                                            }
                                        >
                                            <p>{data[selectedRow].city}, </p>
                                            <p>
                                                &nbsp;{data[selectedRow].suburb}
                                            </p>
                                        </div>
                                    </div>

                                    <p>
                                        Date First Listed on:{" "}
                                        {
                                            data[selectedRow]
                                                .date_first_listed_on_website
                                        }
                                    </p>
                                </div>
                            )}
                        </DialogContent>
                        <DialogActions></DialogActions>
                    </Dialog>
                </ThemeProvider>
            </div>
        </div>
    );
}
