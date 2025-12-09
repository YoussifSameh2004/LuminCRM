import React from "react";

export default function Card({ children, className = "" }) {
    return <div className={`card ${className}`}>{children}</div>;
}

Card.Header = function CardHeader({ children, className = "" }) {
    return <div className={`card-header ${className}`}>{children}</div>;
};

Card.Body = function CardBody({ children, className = "" }) {
    return <div className={`card-body ${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = "" }) {
    return <div className={`card-footer ${className}`}>{children}</div>;
};

Card.Title = function CardTitle({ children, className = "" }) {
    return <h3 className={`card-title ${className}`}>{children}</h3>;
};
