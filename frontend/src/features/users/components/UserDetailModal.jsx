import React, { useEffect, useState } from "react";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import Spinner from "../../../components/ui/Spinner";
import { fetchLoginLogs } from "../api";

export default function UserDetailModal({ isOpen, onClose, user }) {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && user) {
            loadLogs(user.id);
        } else {
            setLogs([]);
        }
    }, [isOpen, user]);

    const loadLogs = async (userId) => {
        setLoading(true);
        try {
            const res = await fetchLoginLogs(userId);
            setLogs(res.data.logs.slice(0, 5)); // Just last 5
        } catch (err) {
            console.error("Failed to load logs", err);
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="User Details"
            footer={
                <Button variant="secondary" onClick={onClose}>
                    Close
                </Button>
            }
        >
            <div className="flex flex-col gap-md">
                <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                    <div>
                        <div className="text-sm text-gray-500">Name</div>
                        <div className="font-medium">{user.full_name}</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Email</div>
                        <div className="font-medium">{user.email}</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Role</div>
                        <Badge variant="primary">{user.role}</Badge>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Status</div>
                        <Badge variant={user.is_active ? "success" : "gray"}>
                            {user.is_active ? "Active" : "Inactive"}
                        </Badge>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Created At</div>
                        <div>{new Date(user.created_at).toLocaleDateString()}</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">Last Login</div>
                        <div>{user.last_login ? new Date(user.last_login).toLocaleString() : "Never"}</div>
                    </div>
                </div>

                <div className="mt-lg">
                    <h3 className="section-title text-sm font-bold uppercase text-gray-500 mb-sm">Recent Logins</h3>
                    {loading ? (
                        <div className="text-center p-md"><Spinner size="sm" /></div>
                    ) : (
                        <table className="table" style={{ fontSize: '0.85rem' }}>
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>IP</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.length === 0 && (
                                    <tr><td colSpan="3" className="text-center text-gray-500">No login info available</td></tr>
                                )}
                                {logs.map((log) => (
                                    <tr key={log.id}>
                                        <td>{new Date(log.created_at).toLocaleString()}</td>
                                        <td>{log.ip_address || "Unknown"}</td>
                                        <td>
                                            <Badge variant={log.success ? "success" : "error"} size="sm">
                                                {log.success ? "Success" : "Failed"}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </Modal>
    );
}
