import { Component, ErrorInfo, ReactNode } from 'react';
import { Button, Typography, Layout } from 'antd';

const { Content } = Layout;

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <Layout style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Content style={{ textAlign: 'center' }}>
            <Typography.Title level={1}>Oops!</Typography.Title>
            <Typography.Paragraph>
              Something went wrong. Please try again later.
            </Typography.Paragraph>
            <Button type="primary" onClick={this.handleReload} style={{ marginTop: '16px' }}>
              Reload Page
            </Button>
          </Content>
        </Layout>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
