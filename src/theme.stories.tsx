import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckIcon, CopyIcon, MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useGlobals } from "storybook/preview-api";
import {
  type Brand,
  brands,
  buildTheme,
  type Radius,
  radii,
} from "../.storybook/theme";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

const meta: Meta = {
  title: "Theme/Customizer",
  parameters: {
    layout: "fullscreen",
    // react-day-picker labels day "1" as "Tuesday, December 1st", which this experimental axe rule flags
    a11y: {
      config: {
        rules: [{ id: "label-content-name-mismatch", enabled: false }],
      },
    },
  },
  tags: ["!autodocs"],
};
export default meta;

const toCode = (theme: object) =>
  `<ConfigProvider theme={${JSON.stringify(theme, null, 2).replace(/"(\w+)":/g, "$1:")}}>\n  <App />\n</ConfigProvider>`;

function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        <CopyIcon /> Copy code
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Theme</DialogTitle>
          <DialogDescription>
            Pass this to ConfigProvider at the root of your app.
          </DialogDescription>
        </DialogHeader>
        <pre className="max-h-80 overflow-auto rounded-md bg-muted p-4 text-xs">
          {code}
        </pre>
        <Button
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
          }}
        >
          {copied ? <CheckIcon /> : <CopyIcon />} {copied ? "Copied" : "Copy"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

type Globals = ReturnType<typeof useGlobals>;

function Customizer({
  globals: [globals, updateGlobals],
}: {
  globals: Globals;
}) {
  const brand = globals.brand as Brand;
  const radius = globals.radius as Radius;
  const customColor = (globals.customColor as string) ?? "4f46e5";

  return (
    <div className="flex flex-wrap items-end gap-6 border-b bg-background p-6">
      <div className="grid gap-2">
        <Label>Color</Label>
        <div className="flex items-center gap-1.5">
          {Object.entries(brands).map(([key, b]) => (
            <button
              key={key}
              type="button"
              aria-label={b.label}
              aria-pressed={brand === key}
              title={b.label}
              onClick={() => updateGlobals({ brand: key })}
              className={cn(
                "size-7 rounded-full border-2 border-background ring-2 ring-transparent",
                brand === key && "ring-foreground",
              )}
              style={{
                background:
                  (globals.mode === "dark" ? b.dark : b.light) ||
                  "var(--foreground)",
              }}
            />
          ))}
          <input
            type="color"
            aria-label="Custom color"
            title="Custom color"
            value={`#${customColor}`}
            onChange={(e) =>
              updateGlobals({
                brand: "custom",
                customColor: e.target.value.slice(1),
              })
            }
            className={cn(
              "size-7 cursor-pointer appearance-none overflow-hidden rounded-full border-2 border-background bg-transparent p-0 ring-2 ring-transparent [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0",
              brand === "custom" && "ring-foreground",
            )}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label>Radius</Label>
        <ToggleGroup
          variant="outline"
          aria-label="Radius"
          value={[radius]}
          onValueChange={(v) =>
            v.length && updateGlobals({ radius: v[v.length - 1] })
          }
        >
          {Object.entries(radii).map(([key, value]) => (
            <ToggleGroupItem key={key} value={key}>
              {parseFloat(value)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="grid gap-2">
        <Label>Mode</Label>
        <ToggleGroup
          variant="outline"
          aria-label="Mode"
          value={[globals.mode]}
          onValueChange={(v) =>
            v.length && updateGlobals({ mode: v[v.length - 1] })
          }
        >
          <ToggleGroupItem value="light">
            <SunIcon /> Light
          </ToggleGroupItem>
          <ToggleGroupItem value="dark">
            <MoonIcon /> Dark
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="ml-auto">
        <CopyCode code={toCode(buildTheme(brand, radius, customColor))} />
      </div>
    </div>
  );
}

const visits = [
  { month: "Jan", completed: 186 },
  { month: "Feb", completed: 305 },
  { month: "Mar", completed: 237 },
  { month: "Apr", completed: 273 },
  { month: "May", completed: 209 },
  { month: "Jun", completed: 314 },
];
const chartConfig = {
  completed: { label: "Completed", color: "var(--primary)" },
} satisfies ChartConfig;

const Examples = () => (
  <div className="columns-1 gap-6 p-6 md:columns-2 xl:columns-3 *:mb-6 *:break-inside-avoid">
    <Card>
      <CardHeader>
        <CardDescription>Completed sessions</CardDescription>
        <CardTitle className="text-3xl">1,524</CardTitle>
        <CardAction>
          <Badge>+12.4%</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-40 w-full">
          <BarChart accessibilityLayer data={visits}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis hide />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="completed" fill="var(--color-completed)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your email below to create your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline">GitHub</Button>
          <Button variant="outline">Google</Button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Separator className="flex-1" /> OR CONTINUE WITH{" "}
          <Separator className="flex-1" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="theme-email">Email</Label>
          <Input id="theme-email" type="email" placeholder="m@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="theme-password">Password</Label>
          <Input id="theme-password" type="password" />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Create account</Button>
      </CardFooter>
    </Card>

    <Card>
      <CardContent className="flex justify-center">
        <Calendar
          mode="single"
          defaultMonth={new Date(2026, 11)}
          selected={new Date(2026, 11, 14)}
        />
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Payment method</CardTitle>
        <CardDescription>
          Add a new payment method to your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <RadioGroup
          defaultValue="card"
          aria-label="Payment type"
          className="grid grid-cols-3 gap-2"
        >
          {["card", "paypal", "invoice"].map((v) => (
            <Label
              key={v}
              className="flex flex-col items-center gap-2 rounded-md border p-3 capitalize"
            >
              <RadioGroupItem value={v} /> {v}
            </Label>
          ))}
        </RadioGroup>
        <div className="grid gap-2">
          <Label htmlFor="theme-card-name">Name on card</Label>
          <Input id="theme-card-name" placeholder="Priya Raman" />
        </div>
        <Select
          items={[
            { value: "team", label: "Team plan" },
            { value: "enterprise", label: "Enterprise plan" },
          ]}
          defaultValue="team"
        >
          <SelectTrigger className="w-full" aria-label="Plan">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="team">Team plan</SelectItem>
            <SelectItem value="enterprise">Enterprise plan</SelectItem>
          </SelectContent>
        </Select>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Continue</Button>
      </CardFooter>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Team members</CardTitle>
        <CardDescription>
          Invite your team to collaborate on studies.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {[
          { name: "Priya Raman", email: "priya@example.com", role: "Owner" },
          {
            name: "Daniel Okafor",
            email: "daniel@example.com",
            role: "Editor",
          },
          { name: "Mei Tanaka", email: "mei@example.com", role: "Viewer" },
        ].map((m) => (
          <div key={m.email} className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>
                {m.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-sm">
              <p className="font-medium">{m.name}</p>
              <p className="text-muted-foreground">{m.email}</p>
            </div>
            <Badge variant="secondary">{m.role}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what you want to hear about.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {[
          {
            id: "complete",
            label: "Study completed",
            hint: "When every participant has finished.",
            on: true,
          },
          {
            id: "flagged",
            label: "Flagged sessions",
            hint: "When a session needs review.",
            on: true,
          },
          {
            id: "digest",
            label: "Weekly digest",
            hint: "A summary every Monday.",
            on: false,
          },
        ].map((n) => (
          <Field key={n.id} orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor={`theme-${n.id}`}>{n.label}</FieldLabel>
              <FieldDescription>{n.hint}</FieldDescription>
            </FieldContent>
            <Switch id={`theme-${n.id}`} defaultChecked={n.on} />
          </Field>
        ))}
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Recruitment</CardTitle>
        <CardDescription>
          Checkout flow test · 42 of 60 participants
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Progress value={70} aria-label="Recruitment progress" />
        <div className="grid gap-2">
          <Label>Session length</Label>
          <Slider defaultValue={[20]} max={60} aria-label="Session length" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Desktop</Badge>
          <Badge variant="secondary">Mobile</Badge>
          <Badge variant="outline">English</Badge>
          <Badge variant="destructive">2 flagged</Badge>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Feedback</CardTitle>
        <CardDescription>Tell us how we can improve.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="bug">
          <TabsList>
            <TabsTrigger value="bug">Bug</TabsTrigger>
            <TabsTrigger value="idea">Idea</TabsTrigger>
          </TabsList>
          <TabsContent value="bug" className="grid gap-3 pt-2">
            <Textarea
              aria-label="Describe the bug"
              placeholder="What went wrong?"
            />
            <Label>
              <Checkbox defaultChecked /> Include session recording
            </Label>
          </TabsContent>
          <TabsContent value="idea" className="pt-2">
            <Textarea
              aria-label="Describe the idea"
              placeholder="What should we build?"
            />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button>Submit</Button>
      </CardFooter>
    </Card>
  </div>
);

export const Customizer_: StoryObj = {
  name: "Customizer",
  // Storybook hooks only work directly in render, so globals are read here and passed down
  render: function Render() {
    const globals = useGlobals();
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Customizer globals={globals} />
        <Examples />
      </div>
    );
  },
};
