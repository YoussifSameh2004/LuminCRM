import React from "react";
import Badge from "./Badge";

export default function StatusBadge({ isActive }) {
    return (
        <Badge variant={isActive ? "success" : "gray"}>
            {isActive ? "Active" : "Inactive"}
        </Badge>
    );
}
