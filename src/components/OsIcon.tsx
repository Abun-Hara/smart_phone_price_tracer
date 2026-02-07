import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMobileScreenButton, faMobile, faClock, faCircleQuestion } from '@fortawesome/free-solid-svg-icons';
import { faAndroid, faApple } from '@fortawesome/free-brands-svg-icons';
import type { OperatingSystem } from '@/types/phone';

const OS_ICONS: Record<OperatingSystem, IconDefinition> = {
  Android: faAndroid,
  iOS: faApple,
  HarmonyOS: faMobileScreenButton,
  KaiOS: faMobile,
  Tizen: faClock,
  Other: faCircleQuestion,
};

interface OsIconProps {
  os: OperatingSystem;
  className?: string;
}

export function OsIcon({ os, className = '' }: OsIconProps) {
  const icon = OS_ICONS[os];
  return (
    <FontAwesomeIcon
      icon={icon}
      className={className}
      title={os}
    />
  );
}
