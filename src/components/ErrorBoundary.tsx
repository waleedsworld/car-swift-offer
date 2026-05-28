import React from "react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * App-wide error boundary.
 *
 * Without this, a single render error anywhere in the tree unmounts the whole
 * SPA and leaves the user staring at a blank white page. This catches those
 * errors and shows a recoverable, mobile-friendly fallback instead.
 */
class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Surface for debugging / monitoring without crashing the app.
    console.error("Unhandled UI error caught by ErrorBoundary:", error, info);
  }

  handleReload = () => {
    // Full reload clears any corrupted in-memory state.
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-background px-4 py-12 text-center"
        >
          <div className="w-full max-w-md space-y-4">
            <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
              Something went wrong
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base">
              Sorry, an unexpected error stopped this page from loading. You can
              try again or head back to the homepage.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-6 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                Go to homepage
              </button>
            </div>
            {import.meta.env.DEV && this.state.error && (
              <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted p-3 text-left text-xs text-muted-foreground">
                {this.state.error.message}
              </pre>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
