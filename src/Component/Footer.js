import React from "react";
const Footer = ({ handleSubmit, newItem, setNewItem }) => {
    return (
    <div className="footer">
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter a new task..." value={newItem}
        onChange={(e) => setNewItem(e.target.value)}/>
        <button type="submit">Add new task</button>
        </form>
    </div>
    );
};
export default Footer;
