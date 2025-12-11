import React from "react";
import Card from "./Card";

export default function StatCard({ title, value, icon, variant = "primary" }) {
    // Map variant to color style if needed, or just use css var
    const getColor = (v) => {
        const colors = {
            primary: "var(--color-primary)",
            success: "var(--color-success)",
            warning: "var(--color-warning)",
            error: "var(--color-error)",
        };
        return colors[v] || colors.primary;
    };

    return (
        <Card className="hover:shadow-md transition-shadow">
            <Card.Body>
                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-xs">{title}</div>
                        <div className="text-3xl font-bold" style={{ color: getColor(variant) }}>{value}</div>
                    </div>
                    {icon && (
                        <div className="stat-icon p-sm rounded-full" style={{ backgroundColor: `${getColor(variant)}20`, color: getColor(variant), fontSize: '1.5rem' }}>
                            {icon}
                        </div>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}
