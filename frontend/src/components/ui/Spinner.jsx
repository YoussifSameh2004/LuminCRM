import React from "react";

export default function Spinner({ size = "md", variant = "primary" }) {
    const sizeClass = size !== "md" ? `spinner-${size}` : "";
    const variantClass = variant ? `spinner-${variant}` : "";

    return <span className={`spinner ${sizeClass} ${variantClass}`.trim()} />;
}
