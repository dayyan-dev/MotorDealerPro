import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    this.props.onError?.(error, errorInfo)
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center text-center p-8 py-16 min-h-[400px]"
          role="alert"
        >
          <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center mb-6 text-danger">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-display font-bold text-primary mb-2">
            {this.props.title || 'Oops! Something went wrong'}
          </h2>
          <p className="text-gray-500 mb-6 max-w-md">
            {this.props.message || 'We have encountered an unexpected error. Our team has been notified.'}
          </p>
          <motion.button
            onClick={this.handleRetry}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-medium shadow-lg shadow-primary/20"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </motion.button>
          {this.props.showDetails && this.state.error && (
            <details className="mt-8 text-left text-sm text-gray-500 max-w-2xl w-full">
              <summary className="cursor-pointer font-medium text-primary mb-2">Error Details</summary>
              <pre className="bg-gray-50 p-4 rounded-xl overflow-auto border border-gray-200">
                {this.state.error.toString()}
              </pre>
            </details>
          )}
        </motion.div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
