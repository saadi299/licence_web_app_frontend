'use client'

import React from 'react'
import styles from "./DeleteModal.module.css"
import { useState } from 'react';
import DeleteIcon from "@mui/icons-material/Delete";

export default function DeleteModal(props) {
    const [localApplicantDetail, setLocalApplicantDetail] = useState({});
    console.log("localApplicantDetail", localApplicantDetail);
    console.log("props.selectedRowId", props.selectedRowId);

    
    const closeDeleteModal = () => {
        props.setDeleteModalOpen(false);
      };
  return (
    <div className={styles["delete_modal_container"]} onClick={closeDeleteModal}>
    <div className={styles["delete_modal_content"]}>
        <div className={styles["delete_ico"]}>
        <DeleteIcon
                style={{ color: "#FF3C5F", cursor: "pointer" }}
              />

        </div>
      <h2>Are you sure?</h2>
      <p>Do you really want to delete this list?</p>
   

     <div className={styles["delete_modal_ctrl"]}>
     <button onClick={closeDeleteModal}>Cancel</button>
     <button onClick={() => deleteRow(tableMeta.rowIndex)}>Delete</button>
  
     </div>
    </div>
  </div>
  )
}
