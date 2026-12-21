import { journey } from '../../lib/journey'

export const clay = (color, roughness = 0.55) => <meshStandardMaterial color={color} roughness={roughness} metalness={0} />
export const floatSpeed = (s) => (journey.reduce ? 0 : s)
