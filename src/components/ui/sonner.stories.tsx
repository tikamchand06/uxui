import type { Meta, StoryObj } from "@storybook/react-vite";
import { toast } from "sonner";
import { Button } from "./button";
import { Toaster } from "./sonner";

const meta: Meta<typeof Toaster> = {
  title: "Feedback/Toast",
  component: Toaster,
};
export default meta;

type Story = StoryObj<typeof Toaster>;

export const Types: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast("Study saved as draft")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Study launched")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info("3 participants joined")}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Credits running low")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.error("Upload failed")}>
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1500)), {
            loading: "Saving…",
            success: "Saved",
            error: "Failed",
          })
        }
      >
        Promise
      </Button>
    </div>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast("Study deleted", {
          description: "You can restore it within 30 days.",
          action: { label: "Undo", onClick: () => toast.success("Restored") },
        })
      }
    >
      Delete study
    </Button>
  ),
};
