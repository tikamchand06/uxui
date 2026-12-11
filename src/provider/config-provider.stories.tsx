import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConfigProvider } from "./config-provider";

const meta: Meta<typeof ConfigProvider> = {
  title: "Config/ConfigProvider",
  component: ConfigProvider,
};
export default meta;

type Args = { primary: string; radius: string; ring: string };
type Story = StoryObj<Args>;

const Showcase = () => (
  <div className="grid w-[28rem] gap-4">
    <div className="flex flex-wrap items-center gap-2">
      <Button>Primary</Button>
      <Button variant="outline">Outline</Button>
      <Badge>Badge</Badge>
      <Switch defaultChecked aria-label="Preview switch" />
      <Checkbox defaultChecked aria-label="Preview checkbox" />
    </div>
    <Input aria-label="Preview input" placeholder="Focus me to see the ring" />
    <Slider aria-label="Preview slider" defaultValue={[60]} />
    <Progress aria-label="Preview progress" value={70} />
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">Overview</TabsTrigger>
        <TabsTrigger value="b">Recordings</TabsTrigger>
      </TabsList>
      <TabsContent value="a" className="text-sm text-muted-foreground">
        Every component reads the same tokens.
      </TabsContent>
      <TabsContent value="b" className="text-sm text-muted-foreground">
        12 recordings
      </TabsContent>
    </Tabs>
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Open dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Themed dialog</DialogTitle>
          <DialogDescription>The backdrop uses the overlay token.</DialogDescription>
        </DialogHeader>
        <Label htmlFor="themed-name">Name</Label>
        <Input id="themed-name" />
      </DialogContent>
    </Dialog>
  </div>
);

export const ThemeTokens: Story = {
  args: { primary: "#4f46e5", radius: "1rem", ring: "#a5b4fc" },
  argTypes: {
    primary: { control: "color" },
    ring: { control: "color" },
    radius: { control: "text" },
  },
  render: ({ primary, radius, ring }) => (
    <ConfigProvider theme={{ token: { primary, primaryForeground: "#ffffff", radius, ring } }}>
      <Showcase />
    </ConfigProvider>
  ),
};

export const LightAndDarkTokens: Story = {
  render: () => (
    <ConfigProvider
      theme={{
        token: { primary: "#0f766e", primaryForeground: "#ffffff", codeKeyword: "#7c3aed" },
        darkToken: { primary: "#5eead4", primaryForeground: "#042f2e", codeKeyword: "#c4b5fd" },
      }}
    >
      <Showcase />
    </ConfigProvider>
  ),
};
