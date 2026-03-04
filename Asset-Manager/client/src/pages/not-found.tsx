import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md mx-auto border-destructive/50 bg-destructive/5">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive font-bold items-center">
            <AlertCircle className="w-8 h-8" />
            <h1 className="text-2xl">404 Page Not Found</h1>
          </div>
          <p className="mt-4 text-sm text-foreground/80">
            The page you are looking for does not exist.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
