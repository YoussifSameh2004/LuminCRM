import React, { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Spinner from "../components/ui/Spinner";
import apiClient from "../config/apiClient";

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const res = await apiClient.get("/users/me");
            setUser(res.data.user);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <MainLayout>
                <div className="flex items-center justify-center p-xl" style={{ minHeight: '400px' }}>
                    <Spinner size="lg" />
                </div>
            </MainLayout>
        );
    }

    if (!user) {
        return (
            <MainLayout>
                <div className="p-xl text-error">Failed to load profile.</div>
            </MainLayout>
        )
    }

    return (
        <MainLayout>
            <div className="page-header">
                <h1 className="page-title">My Profile</h1>
                <p className="page-description">View your account details</p>
            </div>

            <div style={{ maxWidth: '800px' }}>
                <Card>
                    <Card.Body>
                        <div className="flex flex-col gap-lg">
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-lg)' }}>
                                <div>
                                    <div className="text-sm text-gray-500 uppercase font-bold mb-xs">Full Name</div>
                                    <div className="text-xl font-medium">{user.full_name}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 uppercase font-bold mb-xs">Email Address</div>
                                    <div className="text-lg">{user.email}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 uppercase font-bold mb-xs">Role</div>
                                    <div><Badge variant="primary" size="lg">{user.role}</Badge></div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 uppercase font-bold mb-xs">Last Login</div>
                                    <div className="text-lg">
                                        {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "This is your first session"}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        </MainLayout>
    );
}
