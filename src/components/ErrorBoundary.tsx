import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message?: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: unknown) {
    // Log to console for debugging
    // eslint-disable-next-line no-console
    console.error('Uncaught error in component tree:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 text-red-900 p-6">
          <div>
            <h2 className="text-xl font-bold mb-2">An error occurred</h2>
            <pre className="whitespace-pre-wrap text-sm">{this.state.message}</pre>
          </div>
        </div>
      );
    }

    return this.props.children as JSX.Element;
  }
}
