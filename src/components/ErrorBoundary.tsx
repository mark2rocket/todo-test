import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    localStorage.removeItem('eisenflow-storage');
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#121212]">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neon-red mb-4">오류 발생</h1>
            <p className="text-gray-400 mb-8">
              데이터를 불러오는 중 문제가 발생했습니다.
            </p>
            <button
              onClick={this.handleReset}
              className="px-6 py-3 bg-neon-blue text-white rounded-lg hover:bg-neon-blue/80 transition"
            >
              데이터 복구 및 새로고침
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
