import React from "react";
import Badge from "./Badge";

const getRoleVariant = (role) => {
    switch (role) {
        case "ADMIN":
            return "error"; // Red
        case "MANAGER":
            return "warning"; // Yellow
        case "SALES":
            return "primary"; // Blue
        case "SUPPORT":
            return "success"; // Green
        default:
            return "gray";
    }
};

export default function RoleBadge({ role }) {
    return (
        <Badge variant={getRoleVariant(role)}>
            {role || "N/A"}
        </Badge>
    );
}
