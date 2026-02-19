export interface ReusableButtonConfig {
  // Button content
  label?: string;
  
  // Icons - supports both PNG/JPG and SVG
  iconLeft?: string;            // Path to icon (PNG/JPG)
  iconRight?: string;           // Path to icon (PNG/JPG)
  svgIcon?: string;            // Path to SVG icon (will be rendered inline)
  svgIconPosition?: 'left' | 'right' | 'only'; // Default: 'left'
  iconWidth?: number;
  iconHeight?: number;
  iconAlt?: string;
  
  // Styling - Tailwind classes
  textColor?: string;           // Default: 'text-primary-borderColor'
  borderColor?: string;         // Default: 'border-primary-borderColor'
  backgroundColor?: string;     // Default: none (transparent)
  hoverEffect?: string;         // Default: 'hover:bg-primary-light/10'
  
  // Custom CSS values (override Tailwind)
  customTextColor?: string;     // CSS color value like 'white' or '#ffffff'
  customBorderColor?: string;   // CSS color value like 'white' or '#ffffff'
  customBackgroundColor?: string; // CSS color value like 'var(--Content-Secondary, #64748B)'
  customHoverEffect?: string;   // CSS hover effect
  
  // Typography
  fontSize?: string;            // Default: uses text-sm
  fontWeight?: string;          // Default: uses font-bold
  
  // Dimensions
  width?: string;
  height?: string;
  
  // Behavior
  disabled?: boolean;           // Default: false
  type?: 'button' | 'submit' | 'reset';  // Default: 'button'
  
  // Custom classes
  customClasses?: string[];
}