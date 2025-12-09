import React from 'react';

import styles from "./btn.module.css";

const GeneralBtn = ({ title, firstName, firstSurname }) => {
    const handleClick = () => {
        if (title === "Crear") {
            console.log(firstName);
        } else if (title === "Editar") {
            console.log(firstSurname);
        } else {
            console.log('Título:', title);
        }
    };

    const className = title === "Crear" ? styles.btnCreate : styles.btnUpdate;
    return (
        <button className={className} onClick={handleClick}>
            {title}
        </button>
    );
};

export default GeneralBtn;