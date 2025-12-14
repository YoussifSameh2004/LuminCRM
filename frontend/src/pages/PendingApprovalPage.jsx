import React from "react";
import MainLayout from "../components/layout/MainLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/slice";
import { useNavigate } from "react-router-dom";

export default function PendingApprovalPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <img
                    className="mx-auto h-12 w-auto"
                    src="https://tailwindui.com/img/logos/workflow-mark-indigo-600.svg"
                    alt="Workflow"
                />
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Account Pending Approval
                </h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <Card>
                    <Card.Body className="text-center">
                        <div className="mb-6 flex justify-center">
                            <span style={{ fontSize: "4rem" }}>⏳</span>
                        </div>

                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            Welcome, {user?.full_name}!
                        </h3>

                        <p className="text-gray-600 mb-6">
                            Your account has been created successfully but has not yet been assigned a role or company.
                        </p>

                        <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-6 text-left">
                            <p className="text-sm text-blue-700">
                                <strong>What happens now?</strong><br />
                                An administrator will review your account and assign you to the appropriate team. You will gain access to the dashboard once approved.
                            </p>
                        </div>

                        <Button variant="secondary" onClick={handleLogout} className="w-full">
                            Sign Out
                        </Button>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
}
