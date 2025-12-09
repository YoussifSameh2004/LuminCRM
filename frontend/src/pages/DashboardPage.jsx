import React from "react";
import { useAuth } from "../hooks/useAuth";
import MainLayout from "../components/layout/MainLayout";
import Card from "../components/ui/Card";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <MainLayout>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-description">
          Welcome to your CRM dashboard
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--spacing-lg)" }}>
        <Card>
          <Card.Header>
            <Card.Title>Quick Stats</Card.Title>
          </Card.Header>
          <Card.Body>
            <div className="flex flex-col gap-md">
              <div>
                <div className="text-sm text-gray-600">Total Leads</div>
                <div className="text-2xl font-bold">0</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Active Deals</div>
                <div className="text-2xl font-bold">0</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Contacts</div>
                <div className="text-2xl font-bold">0</div>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Your Profile</Card.Title>
          </Card.Header>
          <Card.Body>
            <div className="flex flex-col gap-sm">
              <div>
                <div className="text-sm text-gray-600">Name</div>
                <div className="font-medium">{user?.full_name || user?.fullName || "N/A"}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Email</div>
                <div className="font-medium">{user?.email}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Role</div>
                <div className="font-medium">{user?.role || "User"}</div>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Recent Activity</Card.Title>
          </Card.Header>
          <Card.Body>
            <div className="text-sm text-gray-500">
              No recent activity
            </div>
          </Card.Body>
        </Card>
      </div>
    </MainLayout>
  );
}
