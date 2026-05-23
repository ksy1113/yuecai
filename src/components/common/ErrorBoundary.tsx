import React, { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('悦财组件错误:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-8 text-center">
          <p className="text-[#FF7A3D] font-medium mb-2">该区域加载出错</p>
          <p className="text-sm text-[#00211A]/40 mb-4">{this.state.error?.message}</p>
          <button onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg bg-[#083C2F] text-white text-sm">
            刷新页面
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
