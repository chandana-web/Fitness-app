import { brand } from '../theme.js'

/** The app's signature motif — an animated heartbeat line used as a section divider. */
export default function PulseDivider({ color = brand.lime }) {
  return (
    <svg className="pulse-divider" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="pulse-line"
        style={{ stroke: color, filter: `drop-shadow(0 0 6px ${color}80)` }}
        d="M0,20 L140,20 L160,4 L180,36 L200,10 L215,30 L230,20 L600,20"
      />
    </svg>
  )
}
