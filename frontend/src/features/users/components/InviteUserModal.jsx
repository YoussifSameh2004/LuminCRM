import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { inviteUser } from "../api";
import { toast } from "react-toastify";
import apiClient from "../../../config/apiClient";

// Simple roles map for the dropdown
const ROLE_OPTIONS = [
    { label: "Sales", value: 3 },
    { label: "Support", value: 4 },
    { label: "Manager", value: 2 },
    { label: "Admin", value: 1 },
];

export default function InviteUserModal({ onClose, onSuccess }) {
    const [email, setEmail] = useState("");
    const [roleId, setRoleId] = useState(3); // Default Sales
    const [loading, setLoading] = useState(false);

    const { user: currentUser } = useSelector((state) => state.auth);
    const [companies, setCompanies] = useState([]);
    const [selectedCompanyId, setSelectedCompanyId] = useState("");

    // Fetch companies if Super Admin
    useEffect(() => {
        if (currentUser?.role === "SUPER_ADMIN") {
            apiClient.get("/companies")
                .then(res => setCompanies(res.data))
                .catch(err => console.error("Failed to load companies", err));
        }
    }, [currentUser]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                email,
                roleId: Number(roleId),
            };
            if (currentUser?.role === "SUPER_ADMIN") {
                if (!selectedCompanyId) {
                    toast.error("Please select a company");
                    setLoading(false);
                    return;
                }
                payload.companyId = Number(selectedCompanyId);
            }

            await inviteUser(payload);
            toast.success("User invited successfully");
            onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to invite user");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" style={{ zIndex: 9999 }}>
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Invite New User</h2>
                <form onSubmit={handleSubmit}>

                    {currentUser?.role === "SUPER_ADMIN" && (
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">Company</label>
                            <select
                                value={selectedCompanyId}
                                onChange={(e) => setSelectedCompanyId(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                required
                            >
                                <option value="">Select Company...</option>
                                {companies.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select
                            value={roleId}
                            onChange={(e) => setRoleId(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        >
                            {ROLE_OPTIONS.map((role) => (
                                <option key={role.value} value={role.value}>
                                    {role.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Inviting..." : "Invite"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
