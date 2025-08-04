import React from 'react';
import * as LucideIcons from 'lucide-react';

type IconName = keyof typeof LucideIcons;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = 'currentColor',
  className,
}) => {
  const LucideIcon = LucideIcons[name] as React.FC<{
    size?: number;
    color?: string;
    className?: string;
  }>;

  if (!LucideIcon) return null;

  return <LucideIcon size={size} color={color} className={className} />;
};

export default Icon;
