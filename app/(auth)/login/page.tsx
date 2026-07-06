import { AuthForm } from "@/components/auth-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <Card className="glass w-full max-w-md shadow-soft">
      <CardHeader>
        <CardTitle className="text-2xl">ForgeWrite AI</CardTitle>
        <CardDescription>Log in to generate, save, and manage your AI content.</CardDescription>
      </CardHeader>
      <CardContent>
        <AuthForm mode="login" />
      </CardContent>
    </Card>
  );
}
