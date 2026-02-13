import React from "react";
import PropTypes from "prop-types";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to error reporting service in production
    if (process.env.NODE_ENV === "development") {
      console.error("Error caught by boundary:", error, errorInfo);
    }
    this.setState({ errorInfo });
    // TODO: Log to error reporting service (Sentry, LogRocket, etc.)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="error-boundary"
          role="alert"
          style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}
        >
          {/* Floating badge */}
          <div
            style={{
              position: "absolute",
              top: "2rem",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 2,
            }}
          >
            <div
              style={{
                background: "linear-gradient(120deg, #4f46e5 0%, #10b981 100%)",
                color: "#fff",
                borderRadius: "2rem",
                padding: "0.5rem 1.5rem",
                fontWeight: 700,
                fontSize: "1.1rem",
                boxShadow: "0 2px 12px 0 rgba(127,90,240,0.15)",
                letterSpacing: "0.04em",
                display: "flex",
                alignItems: "center",
                gap: "0.7rem",
              }}
            >
              <i
                className="fas fa-exclamation-triangle"
                style={{ marginRight: "0.5rem" }}
                aria-hidden="true"
              ></i>
              Error
            </div>
          </div>
          <div
            className="error-content"
            style={{
              backdropFilter: "blur(10px) saturate(160%)",
              background: "rgba(30,34,54,0.55)",
              borderRadius: "1.5rem",
              boxShadow: "0 8px 32px 0 rgba(31,38,135,0.10)",
              padding: "2.5rem 1.5rem",
              position: "relative",
            }}
          >
            {/* Animated accent divider */}
            <div
              style={{
                height: "5px",
                background: "linear-gradient(90deg, #4f46e5 0%, #10b981 100%)",
                borderRadius: "1.5rem",
                marginBottom: "1.5rem",
                width: "100%",
              }}
            />
            <h1>Oops! Something went wrong</h1>
            <p className="error-message">
              We apologize for the inconvenience. The application encountered an
              unexpected error.
            </p>
            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="error-details">
                <summary>Error details (Development only)</summary>
                <pre>{this.state.error.toString()}</pre>
                {this.state.errorInfo && (
                  <pre>{this.state.errorInfo.componentStack}</pre>
                )}
              </details>
            )}
            <div className="error-actions">
              <button
                onClick={() => window.location.reload()}
                className="btn btn-primary"
              >
                Reload Page
              </button>
              <a href="#hero" className="btn btn-outline">
                Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;

