import { Component } from 'react'

/** Shows `fallback` instead of crashing the page when a child throws (e.g. WebGL unavailable). */
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.warn('[ErrorBoundary]', error)
    this.props.onError?.(error)
  }

  render() {
    return this.state.hasError ? this.props.fallback ?? null : this.props.children
  }
}
