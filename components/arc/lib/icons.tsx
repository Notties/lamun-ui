import IconBase from "@solar-icons/react/lib/IconBase";
import type { IconProps as SolarIconProps } from "@solar-icons/react/lib/types";
import type { ComponentType } from "react";

type IconProps = {
  icon: ComponentType<SolarIconProps>;
  size?: 14 | 16 | 18 | 20;
  className?: string;
};

/** Decorative icon. Put the accessible name on the enclosing control. */
export function Icon({ icon: Glyph, size = 16, className }: IconProps) {
  // Solar's own size prop is an inline width, which Arc's stylesheets couldn't change.
  return <Glyph style={{ fontSize: size }} className={className} />;
}

// Solar has one heading icon and the editor needs three levels, so these are
// drawn the way Solar draws its own.
const H = "M3 5V19M12 5V19M3 12H12";

function HeadingIcon({ level, ...props }: SolarIconProps & { level: string }) {
  return (
    <IconBase {...props}>
      <path d={`${H}${level}`} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </IconBase>
  );
}

export function Heading1Icon(props: SolarIconProps) {
  return <HeadingIcon iconName="heading-1" level="M16.5 12.5L19 11V19" {...props} />;
}

export function Heading2Icon(props: SolarIconProps) {
  return <HeadingIcon iconName="heading-2" level="M16.5 13C16.5 11.9 17.4 11 18.75 11C20.1 11 21 11.9 21 13C21 15 16.5 16.5 16.5 19H21" {...props} />;
}

export function Heading3Icon(props: SolarIconProps) {
  return <HeadingIcon iconName="heading-3" level="M16.6 12.2C17 11.5 17.8 11 18.7 11C20 11 21 11.8 21 12.9C21 14 20 14.8 18.7 14.8C20 14.8 21 15.7 21 16.9C21 18.1 20 19 18.7 19C17.7 19 16.9 18.5 16.5 17.7" {...props} />;
}
