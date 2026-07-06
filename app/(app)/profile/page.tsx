import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Profile</h1>
        <p className="text-muted-foreground">Your account details and workspace identity.</p>
      </div>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>{user?.name}</CardTitle>
          <CardDescription>{user?.email}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Member since</p>
            <p className="font-medium">{user?.createdAt ? formatDate(user.createdAt) : "Recently"}</p>
          </div>
          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Plan</p>
            <p className="font-medium">Developer workspace</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
