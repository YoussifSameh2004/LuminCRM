import React from "react";
import Button from "../ui/Button";

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    height: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "2rem",
                    textAlign: "center",
                    backgroundColor: "#f9fafb"
                }}>
                    <h1 className="text-2xl font-bold mb-md text-gray-800">Something went wrong</h1>
                    <p className="text-gray-600 mb-lg max-w-md">
                        We apologize for the inconvenience. The application encountered an unexpected error.
                    </p>
                    <div className="flex gap-md">
                        <Button variant="primary" onClick={() => window.location.reload()}>
                            Reload Application
                        </Button>
                        <Button variant="secondary" onClick={() => window.location.href = '/'}>
                            Go Home
                        </Button>
                    </div>
                    {process.env.NODE_ENV === 'development' && (
                        <pre className="mt-xl p-md bg-gray-100 rounded text-xs text-left overflow-auto max-w-2xl">
                            {this.state.error?.toString()}
                        </pre>
                    )}
                </div>
            );
        }

        return this.props.children;
    }
}
