import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "../../config/apiClient";

export default function Companies() {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showCreate, setShowCreate] = useState(false);

    // Create/Edit form state
    const [formMode, setFormMode] = useState("create"); // 'create' | 'edit'
    const [editingId, setEditingId] = useState(null);
    const [companyName, setCompanyName] = useState("");
    const [companyActive, setCompanyActive] = useState(true);

    const user = useSelector((state) => state.auth.user);

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get("/companies");
            setCompanies(data);
        } catch (err) {
            setError("Failed to load companies");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateClick = () => {
        setFormMode("create");
        setCompanyName("");
        setCompanyActive(true);
        setEditingId(null);
        setShowCreate(true);
        setError("");
    };

    const handleEditClick = (company) => {
        setFormMode("edit");
        setCompanyName(company.name);
        setCompanyActive(company.is_active);
        setEditingId(company.id);
        setShowCreate(true);
        setError("");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteClick = async (id, name) => {
        if (!window.confirm(`Are you sure you want to delete company "${name}"? This action cannot be undone.`)) {
            return;
        }
        try {
            await axios.delete(`/companies/${id}`);
            fetchCompanies();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete company");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!companyName.trim()) return;

        try {
            if (formMode === "create") {
                await axios.post("/companies", { name: companyName });
            } else {
                await axios.put(`/companies/${editingId}`, {
                    name: companyName,
                    isActive: companyActive
                });
            }

            setCompanyName("");
            setShowCreate(false);
            fetchCompanies();
        } catch (err) {
            setError(err.response?.data?.message || `Failed to ${formMode} company`);
        }
    };

    if (user?.role !== "SUPER_ADMIN") {
        return <div className="p-6">Access Denied. Super Admin only.</div>;
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Companies</h1>
                <button
                    onClick={() => {
                        if (showCreate) setShowCreate(false);
                        else handleCreateClick();
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {showCreate ? "Cancel" : "Add Company"}
                </button>
            </div>

            {error && <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">{error}</div>}

            {showCreate && (
                <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded border">
                    <h3 className="text-lg font-medium mb-4">{formMode === 'create' ? 'Create New Company' : 'Edit Company'}</h3>
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                            <input
                                type="text"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                placeholder="Enter company name"
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        {formMode === 'edit' && (
                            <div className="flex items-center">
                                <input
                                    id="company_active"
                                    type="checkbox"
                                    checked={companyActive}
                                    onChange={(e) => setCompanyActive(e.target.checked)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                                />
                                <label htmlFor="company_active" className="ml-2 block text-sm text-gray-900">
                                    Active Status
                                </label>
                            </div>
                        )}

                        <div className="flex justify-end gap-2 mt-2">
                            <button
                                type="button"
                                onClick={() => setShowCreate(false)}
                                className="px-4 py-2 border rounded hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                            >
                                {formMode === 'create' ? 'Create' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {companies.map((company) => (
                                <tr key={company.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{company.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{company.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${company.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {company.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(company.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleEditClick(company)}
                                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClick(company.id, company.name)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
