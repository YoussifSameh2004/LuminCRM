import React, { useState, useEffect } from "react";
import { assignUserCompany } from "../api";
import apiClient from "../../../config/apiClient"; // Direct axios usage for companies
import { toast } from "react-toastify";

const ROLE_OPTIONS = [
    { label: "Admin", value: 1 },
    { label: "Manager", value: 2 },
    { label: "Sales", value: 3 },
    { label: "Support", value: 4 },
];

export default function AssignCompanyModal({ user, onClose, onSuccess }) {
    const [companies, setCompanies] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState("");
    const [selectedRole, setSelectedRole] = useState(user?.roleId || 3);
    const [loading, setLoading] = useState(false);

    console.log("AssignCompanyModal Rendered. User:", user);

    useEffect(() => {
        fetchCompanies();
        if (user?.companyId) {
            setSelectedCompany(user.companyId);
        }
    }, [user]);

    const fetchCompanies = async () => {
        try {
            const { data } = await apiClient.get("/companies");
            setCompanies(data);
        } catch (err) {
            console.error("Failed to load companies", err);
            toast.error("Could not load companies list");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedCompany) {
            toast.error("Please select a company");
            return;
        }

        setLoading(true);
        try {
            await assignUserCompany(user.id, {
                companyId: Number(selectedCompany),
                roleId: Number(selectedRole)
            });
            toast.success("User assigned to company successfully");
            onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to assign user");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" style={{ zIndex: 9999 }}>
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Assign Company & Role</h2>
                <div className="mb-4 text-sm text-gray-500">
                    User: <span className="font-medium text-gray-900">{user.full_name}</span> ({user.email})
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Company</label>
                        <select
                            value={selectedCompany}
                            onChange={(e) => setSelectedCompany(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        >
                            <option value="">Select Company...</option>
                            {companies.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name} {c.is_active ? "" : "(Inactive)"}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}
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
                            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
                        >
                            {loading ? "Assigning..." : "Assign"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
