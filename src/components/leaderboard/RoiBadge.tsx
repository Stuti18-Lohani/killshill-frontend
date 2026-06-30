interface Props {
  roi: number;
}

export default function RoiBadge({ roi }: Props) {
  const positive = roi >= 0;

  return (
    <span
      className={
        positive
          ? "font-semibold text-green-600"
          : "font-semibold text-red-600"
      }
    >
      {positive ? "+" : ""}
      {roi.toFixed(2)}%
    </span>
  );
}