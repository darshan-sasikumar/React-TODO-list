import React from "react";
const Header = ({ user, removeItems }) => {
    return (
    <div className="header">
        <h1>{user}</h1>
        {/* <p>Organize your day, one task at a time.</p> */}
        <button onClick={removeItems}>Clear all tasks</button>
    </div>
    );
};
export default Header;
