import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useSelector, useDispatch } from "react-redux";
import CompanyLockOverlay from "../ui/CompanyLockOverlay";
import { fetchMe } from "../../features/auth/api";
import { setCredentials } from "../../features/auth/slice";

export default function MainLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const auth = useSelector((state) => state.auth);
    const isCompanyLocked = useSelector((state) => state.auth.isCompanyLocked);
    const dispatch = useDispatch();

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    // Force check status on mount (to handle local storage stale state)
    useEffect(() => {
        if (auth.accessToken) {
            fetchMe().then(res => {
                // Update user in store with latest data (including is_active)
                dispatch(setCredentials({
                    user: res.data.user || res.data,
                    accessToken: auth.accessToken,
                    refreshToken: auth.refreshToken
                }));
            }).catch(err => {
                console.log("MainLayout: Session check failed", err);
                // 403 will be handled by interceptor
            });
        }
    }, [auth.accessToken, dispatch, auth.refreshToken]);

    console.log("MainLayout: Rendering", { children, isSidebarOpen, isCompanyLocked });

    return (
        <div className={`app-layout ${!isSidebarOpen ? "sidebar-closed" : ""}`}>
            {isCompanyLocked && <CompanyLockOverlay />}
            <Sidebar />
            <div className="main-content">
                <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
                <main className="page-content">{children}</main>
            </div>
        </div>
    );
}
