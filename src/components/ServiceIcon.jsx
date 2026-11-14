import {
  FlaskConical, CircuitBoard, Layers, Cpu, RadioTower, Binary, Zap,
  Wifi, Box, Factory, MonitorSmartphone, ScanSearch, FileText,
} from "lucide-react"

const icons = { FlaskConical, CircuitBoard, Layers, Cpu, RadioTower, Binary, Zap, Wifi, Box, Factory, MonitorSmartphone, ScanSearch, FileText }

export default function ServiceIcon({ name, ...props }) {
  const Icon = icons[name] ?? CircuitBoard
  return <Icon aria-hidden="true" {...props} />
}
