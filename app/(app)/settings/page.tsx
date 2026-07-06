import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Settings</h1>
        <p className="text-muted-foreground">Workspace preferences and generation defaults.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>AI provider</CardTitle>
            <CardDescription>Gemini is active. The service layer can swap to OpenAI without changing routes.</CardDescription>
          </CardHeader>
          <CardContent className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
            Configure GEMINI_API_KEY and GEMINI_MODEL in .env.local.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Usage controls</CardTitle>
            <CardDescription>Rate limiting can be backed by Redis for production multi-instance deployments.</CardDescription>
          </CardHeader>
          <CardContent className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
            This build includes authenticated route protection and per-user persistence.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
