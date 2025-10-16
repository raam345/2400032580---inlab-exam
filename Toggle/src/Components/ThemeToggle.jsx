import React, { useEffect, useState } from "react";

function ThemeToggle({ currentUser, setUser }) {
    const [theme, setTheme] = useState(currentUser.theme || "light");

    useEffect(() => {
        // Apply theme immediately
        document.body.className = theme;

        // Update user theme in localStorage
        const users = JSON.parse(localStorage.getItem("users")) || {};
        if (users[currentUser.username]) {
            users[currentUser.username].theme = theme;
            localStorage.setItem("users", JSON.stringify(users));
            setUser(users[currentUser.username]); // Update App state
        }
    }, [theme]);

    return (
        <div className="theme-toggle">
            <h2>{theme === "light" ? "🌞 Light Mode" : "🌙 Dark Mode"}</h2>
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                Switch to {theme === "light" ? "Dark" : "Light"} Mode
            </button>
        </div>
    );
}

export default ThemeToggle;
