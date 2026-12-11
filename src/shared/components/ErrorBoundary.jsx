// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/components/ErrorBoundary.jsx
import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert">Une erreur inattendue est survenue.</p>
    }

    return this.props.children
  }
}
