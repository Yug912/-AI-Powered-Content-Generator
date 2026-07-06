import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { Prompt } from "@/models/Prompt";
import { Document } from "@/models/Document";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  await connectDB();
  const [totalPrompts, generatedDocs, savedDocs, favoritePrompts] = await Promise.all([
    Prompt.countDocuments({ userId: user?.id }),
    Prompt.countDocuments({ userId: user?.id, category: { $in: ["blog", "email", "explain", "custom"] } }),
    Document.countDocuments({ userId: user?.id }),
    Prompt.countDocuments({ userId: user?.id, favorite: true })
  ]);

  const cards = [
    { label: "Total prompts", value: totalPrompts, detail: "All generations requested" },
    { label: "Documents generated", value: generatedDocs, detail: "AI outputs created" },
    { label: "Saved documents", value: savedDocs, detail: "Reusable content assets" },
    { label: "AI usage statistics", value: favoritePrompts, detail: "Favorite generations" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Dashboard</h1>
        <p className="text-muted-foreground">A quick view of your content workspace.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label} className="glass">
            <CardHeader>
              <CardDescription>{card.label}</CardDescription>
              <CardTitle className="text-3xl">{card.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{card.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Your newest generations and saved work will appear in History and Documents.</CardDescription>
          </CardHeader>
          <CardContent className="grid min-h-48 place-items-center rounded-md border border-dashed text-sm text-muted-foreground">
            Generate content from AI Writer to populate analytics.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Prompt templates</CardTitle>
            <CardDescription>Useful starters for repeat workflows.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {["Launch blog outline", "Client follow-up email", "Explain React component", "Rewrite in concise tone"].map((item) => (
              <div key={item} className="rounded-md border bg-muted/40 p-3">{item}</div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
