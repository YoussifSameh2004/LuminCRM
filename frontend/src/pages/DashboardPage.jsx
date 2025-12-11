import React from "react";
import { useAuth } from "../hooks/useAuth";
import MainLayout from "../components/layout/MainLayout";
import Card from "../components/ui/Card";
import StatCard from "../components/ui/StatCard";

export default function DashboardPage() {
  const { } = useAuth();
  console.log("DashboardPage: Rendering");

  React.useEffect(() => {
    console.log("DashboardPage: Mounted");
  }, []);

  return (
    <MainLayout>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-description">
          Overview of your performance
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "var(--spacing-lg)", marginBottom: "var(--spacing-xl)" }}>
        <StatCard
          title="Total Leads"
          value="142"
          variant="primary"
          icon={<span>🎯</span>}
        />
        <StatCard
          title="Open Deals"
          value="28"
          variant="warning"
          icon={<span>💼</span>}
        />
        <StatCard
          title="Revenue"
          value="$48,200"
          variant="success"
          icon={<span>💰</span>}
        />
        <StatCard
          title="Active Tasks"
          value="5"
          variant="error"
          icon={<span>📝</span>}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "var(--spacing-lg)" }}>
        <Card>
          <Card.Header>
            <Card.Title>Recent Activity</Card.Title>
          </Card.Header>
          <Card.Body>
            <ul className="list-disc pl-md space-y-sm text-gray-600">
              <li>New lead <strong>Acme Corp</strong> added today.</li>
              <li>Deal <strong>Project X</strong> moved to negotiation.</li>
              <li>Call scheduled with <strong>John Doe</strong> for tomorrow.</li>
            </ul>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Quick Actions</Card.Title>
          </Card.Header>
          <Card.Body>
            <div className="flex gap-sm">
              <button className="btn btn-primary btn-sm">Add Lead</button>
              <button className="btn btn-secondary btn-sm">Create Deal</button>
            </div>
          </Card.Body>
        </Card>
      </div>
    </MainLayout>
  );
}
