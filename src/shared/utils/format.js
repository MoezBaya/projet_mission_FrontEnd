// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/utils/format.js
export function formatDate(value, locale = 'fr-FR') {
  if (!value) return ''

  return new Intl.DateTimeFormat(locale).format(new Date(value))
}
