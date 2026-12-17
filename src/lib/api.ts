// Dirección de otra pantalla de Aptus: en onslate, https://<nombre>.onslate.com/ (igual que siempre); con
// VITE_PANTALLAS_BASE (p. ej. https://aptuslegal.app/aptus) apunta a <base>/<nombre>/, que sí se puede incrustar en Books y Creator.
const pantalla = (nombre: string) => {
  const base = ((import.meta.env ? import.meta.env.VITE_PANTALLAS_BASE as string | undefined : '') || '').replace(/\/+$/, '')
  return base ? `${base}/${nombre}/` : `https://${nombre}.onslate.com/`
}
// Función del proyecto Gastos (ExpensesForAptusFinancials): expense_services.
// Desarrollo usa el proxy de Vite (mismo origen); VITE_API_BASE_URL la reemplaza si se define.
const FALLBACK_API = 'https://expensesforaptusfinancials-730085095.development.catalystserverless.com/server/expense_services'
// Todas las llamadas pasan por aquí (en la captura de tiempos los catálogos tenían la URL fija).
export const API_BASE = import.meta.env.DEV
  ? '/api'
  : (import.meta.env.VITE_API_BASE_URL || FALLBACK_API).replace(/\/$/, '')

// A dónde regresa "Cancelar" si no llega ?origin= (calendario de gastos).
export const CALENDAR_URL = import.meta.env.VITE_CALENDAR_URL || pantalla('universal-expenseentry-calendar')
