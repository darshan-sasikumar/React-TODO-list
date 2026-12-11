import React from "react";
import { ImBin } from "react-icons/im";
const Main = ({ items, handleCheck, handleDelete }) => {
    return (
    <ul className="main">
        {
        items.length ? (
            items.map((item) => (
            <li key={item.id}>
                <label className="task-description">
                    <input type="checkbox" checked={item.checked} onChange={() => handleCheck(item.id)}/>
                    <span className={item.checked ? "active" : ""}>
                        {item.desc}
                    </span>
                </label>
                <button className="delete-button" onClick={() => handleDelete(item.id)} aria-label={`Delete ${item.desc}`}>
                    <ImBin />
                </button>
            </li>
        ))
    ) : (
    <li className="empty-message">Your list is empty!</li>
    )}
</ul>
);
};
export default Main;