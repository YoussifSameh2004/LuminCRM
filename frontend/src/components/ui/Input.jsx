import React from "react";

export default function Input({
    label,
    error,
    type = "text",
    className = "",
    required = false,
    ...props
}) {
    const inputClass = error ? "form-input error" : "form-input";

    return (
        <div className="form-group">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="text-error"> *</span>}
                </label>
            )}
            <input
                type={type}
                className={`${inputClass} ${className}`}
                {...props}
            />
            {error && <span className="form-error">{error}</span>}
        </div>
    );
}
