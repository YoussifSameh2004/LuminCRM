import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getInvitation, respondToInvitation } from "../features/users/api";
import Spinner from "../components/ui/Spinner";
import { toast } from "react-toastify";

export default function InvitationPage() {
    const { token } = useParams();
    const navigate = useNavigate();
    const [invitation, setInvitation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Form state
    const [fullName, setFullName] = useState("");
    const [password, setPassword] = useState("");
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        loadInvitation();
    }, [token]);

    const loadInvitation = async () => {
        try {
            const res = await getInvitation(token);
            setInvitation(res.data.invitation);
        } catch (err) {
            setError(err.response?.data?.message || "Invalid or expired invitation");
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = async (e) => {
        e.preventDefault();
        setProcessing(true);
        try {
            await respondToInvitation(token, {
                action: 'accept',
                fullName,
                password
            });
            toast.success("Invitation accepted! Please login.");
            navigate("/login");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to accept");
        } finally {
            setProcessing(false);
        }
    };

    const handleReject = async () => {
        if (!window.confirm("Are you sure you want to reject this invitation?")) return;
        setProcessing(true);
        try {
            await respondToInvitation(token, { action: 'reject' });
            toast.info("Invitation rejected");
            navigate("/login");
        } catch (err) {
            toast.error("Failed to reject");
        } finally {
            setProcessing(false);
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center"><Spinner size="lg" /></div>;

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
                <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button onClick={() => navigate("/login")} className="text-blue-600 hover:underline">Go to Login</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
            <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">You're Invited!</h1>
                    <p className="mt-2 text-gray-600">
                        You have been invited to join <span className="font-semibold text-blue-600">{invitation.company_name}</span> as a <span className="font-medium">{invitation.role_name}</span>.
                    </p>
                </div>

                <form onSubmit={handleAccept}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            value={invitation.email}
                            disabled
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-gray-100 text-gray-500"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700">Set Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                            minLength={6}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 font-medium disabled:opacity-50"
                    >
                        {processing ? "Joining..." : "Accept Invitation"}
                    </button>
                </form>

                <div className="mt-4 text-center">
                    <button
                        onClick={handleReject}
                        disabled={processing}
                        className="text-gray-500 text-sm hover:text-red-600"
                    >
                        Decline Invitation
                    </button>
                </div>
            </div>
        </div>
    );
}
