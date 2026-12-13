import { FiAlertCircle, FiAlertTriangle, FiCheckCircle, FiInfo, FiX } from "react-icons/fi";

export type Tone = "success" | "info" | "warning" | "error";

export function ToneIcon({ tone, size = 20 }: { tone: Tone; size?: number }) {
  switch (tone) {
    case "success":
      return <FiCheckCircle size={size} aria-hidden="true" />;
    case "warning":
      return <FiAlertTriangle size={size} aria-hidden="true" />;
    case "error":
      return <FiAlertCircle size={size} aria-hidden="true" />;
    default:
      return <FiInfo size={size} aria-hidden="true" />;
  }
}

export function CloseIcon({ size = 16 }: { size?: number }) {
  return <FiX size={size} aria-hidden="true" />;
}
