import React, { useState } from "react";
import { useSelector } from "react-redux";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";

const ROLES = [
    { id: 1, name: "ADMIN" },
    { id: 2, name: "MANAGER" },
    { id: 3, name: "SALES" },
    { id: 4, name: "SUPPORT" },
];

export default function EditUserRoleModal({ isOpen, onClose, user, onSave }) {
    const { user: currentUser } = useSelector((state) => state.auth);
    const [selectedRoleId, setSelectedRoleId] = useState(user?.roleId || 1);
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        setLoading(true);
        try {
            await onSave(selectedRoleId);
            onClose();
        } catch (error) {
            console.error("Failed to update role:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Change User Role"
            footer={
                <>
                    <Button variant="secondary" onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSave} loading={loading}>
                        Save Changes
                    </Button>
                </>
            }
        >
            <div className="form-group">
                <label className="form-label">User</label>
                <div className="font-medium">{user?.full_name} ({user?.email})</div>
            </div>

            <div className="form-group">
                <label className="form-label">Select Role</label>
                <select
                    className="form-select"
                    value={selectedRoleId}
                    onChange={(e) => setSelectedRoleId(parseInt(e.target.value))}
                >
                    {ROLES
                        .filter(role => {
                            const currentUserRole = currentUser?.role; // e.g. "ADMIN" or "SUPER_ADMIN"

                            // Super Admin sees all
                            if (currentUserRole === "SUPER_ADMIN") return true;

                            // Admin cannot see/assign Super Admin
                            if (role.name === "SUPER_ADMIN") return false;

                            // Hierarchy: Can only assign roles lower than self? 
                            // Logic: "make the lower role can't edit any higher role" AND "no role until assigned"
                            // If I am ADMIN (1), I can assign Manager(2), Sales(3), Support(4).
                            // I CANNOT assign Admin(1) (equal) or Super Admin.

                            // Map role names to IDs for frontend comparison if needed, or simple string check
                            // Using logic: If I am ADMIN, I hide ADMIN and SUPER_ADMIN
                            if (currentUserRole === "ADMIN" && (role.name === "ADMIN" || role.name === "SUPER_ADMIN")) return false;

                            // If I am MANAGER, I hide ADMIN, MANAGER, SUPER_ADMIN
                            if (currentUserRole === "MANAGER" && ["ADMIN", "MANAGER", "SUPER_ADMIN"].includes(role.name)) return false;

                            return true;
                        })
                        .map((role) => (
                            <option key={role.id} value={role.id}>
                                {role.name}
                            </option>
                        ))}
                </select>
            </div>

            <div className="mt-md" style={{ padding: "var(--spacing-md)", backgroundColor: "var(--color-warning-light)", borderRadius: "var(--radius-md)", fontSize: "var(--font-size-sm)" }}>
                <strong>Warning:</strong> Changing a user's role will affect their permissions immediately.
            </div>
        </Modal>
    );
}
