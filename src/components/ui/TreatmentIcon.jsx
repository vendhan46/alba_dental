import { Activity, Anchor, Baby, Droplet, Gem, Grip, Layers, ScanFace, ShieldCheck, Siren, Smile, Sparkles, Sun } from 'lucide-react'

const ICONS = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  activity: Activity,
  siren: Siren,
  sun: Sun,
  gem: Gem,
  'scan-face': ScanFace,
  smile: Smile,
  grip: Grip,
  anchor: Anchor,
  layers: Layers,
  baby: Baby,
  droplet: Droplet,
}

export default function TreatmentIcon({ name, size = 22 }) {
  const Icon = ICONS[name] ?? Sparkles
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />
}
