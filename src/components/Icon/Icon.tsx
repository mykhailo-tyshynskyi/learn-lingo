
type IconProps = {
  id: string;
  width?: number;
  height?: number;
  className?: string;
};

export default function Icon({
  id,
  width = 32,
  height = 32,
  className,
}: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
    >
      <use href={`/public/icons.svg#${id}`} />
    </svg>
  ); 
}