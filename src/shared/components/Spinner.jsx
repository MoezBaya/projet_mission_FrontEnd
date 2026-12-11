// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/components/Spinner.jsx
export default function Spinner({ label = 'Chargement...' }) {
  return (
    <div role="status" aria-live="polite">
      {label}
    </div>
  )
}
