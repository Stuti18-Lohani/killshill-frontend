import { Badge } from "@/components/ui/badge";

interface Props {
  accuracy: number;
}

export default function AccuracyBadge({ accuracy }: Props) {
  let variant:
    | "default"
    | "secondary"
    | "destructive"
    | "outline" = "destructive";

  if (accuracy >= 80) variant = "default";
  else if (accuracy >= 60) variant = "secondary";

  return (
    <Badge variant={variant}>
      {accuracy.toFixed(1)}%
    </Badge>
  );
}