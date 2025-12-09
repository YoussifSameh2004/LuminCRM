import React, { useState } from "react";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";

const ROLES = [
    { id: 1, name: "ADMIN" },
    { id: 2, name: "MANAGER" },
    { id: 3, name: "SALES" },
    { id: 4, name: "SUPPORT" },
];

export default function EditUserRoleModal({ isOpen, onClose, user, onSave }) {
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
                    {ROLES.map((role) => (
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
