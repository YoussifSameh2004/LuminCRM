import React from "react";

export default function Button({
    children,
    variant = "primary",
    size = "md",
    block = false,
    loading = false,
    disabled = false,
    onClick,
    type = "button",
    className = "",
    ...props
}) {
    const baseClass = "btn";
    const variantClass = `btn-${variant}`;
    const sizeClass = size !== "md" ? `btn-${size}` : "";
    const blockClass = block ? "btn-block" : "";

    const classes = [
        baseClass,
        variantClass,
        sizeClass,
        blockClass,
        className
    ].filter(Boolean).join(" ");

    return (
        <button
            type={type}
            className={classes}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <span className="spinner" />}
            {children}
        </button>
    );
}
