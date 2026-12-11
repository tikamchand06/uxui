import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { DirectionProvider } from "./direction";
import { Input } from "./input";
import { Label } from "./label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta: Meta<typeof DirectionProvider> = {
  title: "Layout/Direction",
  component: DirectionProvider,
};
export default meta;

type Story = StoryObj<typeof DirectionProvider>;

const Example = ({ dir }: { dir: "ltr" | "rtl" }) => {
  const rtl = dir === "rtl";
  return (
    <DirectionProvider direction={dir}>
      <div dir={dir} className="grid w-96 gap-4">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">{rtl ? "نظرة عامة" : "Overview"}</TabsTrigger>
            <TabsTrigger value="recordings">{rtl ? "التسجيلات" : "Recordings"}</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-sm text-muted-foreground">
            {rtl ? "ملخص نتائج الدراسة." : "Summary of study results."}
          </TabsContent>
          <TabsContent value="recordings" className="text-sm text-muted-foreground">
            {rtl ? "تسجيلات جلسات المشاركين." : "Session recordings from participants."}
          </TabsContent>
        </Tabs>
        <div className="grid gap-2">
          <Label htmlFor={`study-${dir}`}>{rtl ? "اسم الدراسة" : "Study name"}</Label>
          <Input id={`study-${dir}`} defaultValue={rtl ? "اختبار الدفع" : "Checkout flow test"} />
        </div>
        <div className="flex gap-2">
          <Button>{rtl ? "حفظ" : "Save"}</Button>
          <Button variant="outline">{rtl ? "إلغاء" : "Cancel"}</Button>
        </div>
      </div>
    </DirectionProvider>
  );
};

export const RightToLeft: Story = { render: () => <Example dir="rtl" /> };
export const LeftToRight: Story = { render: () => <Example dir="ltr" /> };
