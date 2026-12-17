import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  sectionName?: string;
}

interface State {
  hasError: boolean;
  message: string;
  retryKey: number;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
    retryKey: 0,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(
      `Portfolio section failed: ${this.props.sectionName || 'unnamed section'}`,
      error,
      info.componentStack
    );
  }

  private retry = () => {
    this.setState((state) => ({
      hasError: false,
      message: '',
      retryKey: state.retryKey + 1,
    }));
  };

  public render() {
    if (this.state.hasError) {
      return (
        <section
          aria-live="polite"
          className="relative z-10 min-h-[180px] flex items-center justify-center p-6"
        >
          <div className="living-glass-elevated rounded-3xl p-6 max-w-lg text-center space-y-3">
            <h2 className="font-display text-lg font-bold text-[#F1F5F9]">
              {this.props.sectionName
                ? `${this.props.sectionName} is temporarily unavailable`
                : 'This portfolio section is temporarily unavailable'}
            </h2>
            <p className="text-sm text-[#D4DFEC]">
              The rest of the portfolio is still available. Retry this section or refresh the page.
            </p>
            <button
              type="button"
              onClick={this.retry}
              className="px-4 py-2 rounded-xl bg-[#35D6E8] text-[#090D14] text-xs font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        </section>
      );
    }

    return <div key={this.state.retryKey}>{this.props.children}</div>;
  }
}
