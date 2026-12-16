import React from 'react';

interface GraphicsErrorBoundaryProps {
  children: React.ReactNode;
}

interface GraphicsErrorBoundaryState {
  hasError: boolean;
  isGraphicsFailure: boolean;
}

export class GraphicsErrorBoundary extends React.Component<
  GraphicsErrorBoundaryProps,
  GraphicsErrorBoundaryState
> {
  state: GraphicsErrorBoundaryState = {
    hasError: false,
    isGraphicsFailure: false,
  };

  static getDerivedStateFromError(error: unknown): GraphicsErrorBoundaryState {
    const message = error instanceof Error ? error.message : typeof error === 'string' ? error : '';
    return {
      hasError: true,
      isGraphicsFailure: /\bwebgl(?:2|renderer)?\b|error creating webgl context/i.test(message),
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Memory Desk rendering failed:', error, info.componentStack);
  }

  render(): React.ReactNode {
    if (!this.state.hasError) return this.props.children;

    const { isGraphicsFailure } = this.state;
    return (
      <div className="h-full w-full overflow-y-auto bg-[#0d0b0d] text-[#f4eadc]">
        <main className="flex min-h-full items-center justify-center px-6 py-10">
          <section
            role="alert"
            className="w-full max-w-md rounded-2xl border border-amber-200/15 bg-[#17110e] p-7 shadow-[0_16px_60px_rgba(0,0,0,0.4)]"
          >
            <p className="text-[11px] tracking-[0.2em] text-amber-300/70">MEMORY DESK · 2026</p>
            <h1 className="mt-4 font-serif text-2xl leading-snug text-amber-100">
              {isGraphicsFailure ? '暂时无法显示 3D 书桌' : '书桌暂时没有加载成功'}
            </h1>
            <p className="mt-4 text-sm leading-7 text-stone-300">
              {isGraphicsFailure
                ? '当前浏览器没有成功启动 WebGL 图形功能。你可以重新加载，或用手机自带浏览器、电脑上的 Chrome 或 Edge 打开。'
                : '页面加载时遇到了问题。请重新加载页面，如仍无法打开，请稍后重试。'}
            </p>
            {isGraphicsFailure && (
              <p className="mt-2 text-xs leading-6 text-stone-400">
                如果使用电脑，也可以检查浏览器是否启用了硬件加速。
              </p>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-semibold text-[#21180f] transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              重新加载
            </button>
          </section>
        </main>
      </div>
    );
  }
}
