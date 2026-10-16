import React from 'react'

interface State {
  hasError: boolean
}

export class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-0 bg-[#f9f9f7] cosmic-vignette pointer-events-none" />
      )
    }
    return this.props.children
  }
}
