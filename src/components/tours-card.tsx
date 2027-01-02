import { ToursLink } from '@/components/partner-link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ToursCard({ destination }: { destination: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tours and tickets</CardTitle>
        <CardDescription>
          Compare guided tours and entry tickets for{' '}
          <span className="capitalize">{destination}</span>.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ToursLink destination={destination} />
      </CardContent>
    </Card>
  );
}
