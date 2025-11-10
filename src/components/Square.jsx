import React from "react";
import styles from './Square.module.css';

export default function Square( {keyVal, value,onClick}){
    return (
        <button key={keyVal} value={value} className={styles.SquareCS} type="button" onClick={onClick}>{value}</button>
    );

};