import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaBars, FaBook, FaUsers, FaChalkboardTeacher, FaStickyNote, FaRegFileAlt, FaBell, FaBus, FaUpload } from 'react-icons/fa';

const Sidebar = ({ onSelect }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [openMenu, setOpenMenu] = useState(null);

    const menuItems = [
        { title: "Beginner Guide", icon: <FaBook />, subItems: ["Locations", "Classrooms", "Library", "Washrooms", "Staff Rooms", "Timetable"] },
        { title: "Clubs", icon: <FaUsers />, subItems: ["Club Heads", "Members", "How to Participate"] },
        { title: "Subjects", icon: <FaChalkboardTeacher />, subItems: ["1st Year", "2nd Year", "3rd Year", "4th Year"] },
        { title: "Notes", icon: <FaStickyNote />, subItems: [] },
        { title: "Rules & Regulations", icon: <FaRegFileAlt />, subItems: [] },
        { title: "Bus Routes", icon: <FaBus />, subItems: [] },
        { title: "Reminders", icon: <FaBell />, subItems: ["Coming soon"] },
        { title: "Personal Dashboard 🔜", icon: <FaBook />, subItems: ["Coming Soon!"] },
        
    ];

    const toggleMenu = (title) => {
        setOpenMenu(openMenu === title ? null : title);
    };

    return (
        <div style={{ width: isCollapsed ? "60px" : "250px", backgroundColor: "#1a1a2e", height: "100vh", color: "white", padding: "10px", transition: "width 0.3s" }}>
            
            <button onClick={() => setIsCollapsed(!isCollapsed)} style={{ background: "none", border: "none", color: "white", fontSize: "20px", cursor: "pointer", marginBottom: "20px" }}>
                <FaBars />
            </button>

            {menuItems.map((item) => (
                <div key={item.title}>
                    <div onClick={() => item.subItems.length > 0 ? toggleMenu(item.title) : onSelect(item.title)}
                        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px", cursor: "pointer", borderRadius: "8px", marginBottom: "5px", backgroundColor: openMenu === item.title ? "#2a2a4e" : "transparent" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            {item.icon}
                            {!isCollapsed && item.title}
                        </span>
                        {!isCollapsed && item.subItems.length > 0 && (openMenu === item.title ? <FaChevronUp /> : <FaChevronDown />)}
                    </div>

                    {openMenu === item.title && !isCollapsed && (
                        <div style={{ paddingLeft: "20px" }}>
                            {item.subItems.map((sub) => (
                                <div key={sub} onClick={() => onSelect(sub)}
                                    style={{ padding: "8px", cursor: "pointer", color: "#aaa", borderRadius: "5px" }}
                                    onMouseEnter={e => e.target.style.color = "white"}
                                    onMouseLeave={e => e.target.style.color = "#aaa"}>
                                    {sub}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}

            <div style={{ position: "absolute", bottom: "20px" }}>
                <button style={{ backgroundColor: "#4f46e5", color: "white", border: "none", padding: "10px 15px", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                    <FaUpload /> {!isCollapsed && "Upload Documents"}
                </button>
            </div>
        </div>
    );
};

export default Sidebar;