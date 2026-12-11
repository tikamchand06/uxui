import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "./input-otp";
import { Label } from "./label";

const meta: Meta<typeof InputOTP> = {
  title: "Data Entry/InputOTP",
  component: InputOTP,
};
export default meta;

type Story = StoryObj<typeof InputOTP>;

export const Default: Story = {
  render: () => (
    <div className="grid gap-2">
      <Label htmlFor="otp-default">Verification code</Label>
      <InputOTP id="otp-default" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  ),
};

function ControlledOTP() {
  const [value, setValue] = useState("");
  return (
    <div className="grid gap-2">
      <Label htmlFor="otp-session">Session PIN</Label>
      <InputOTP id="otp-session" maxLength={4} value={value} onChange={setValue}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-sm text-muted-foreground">
        {value.length === 4 ? `Joining session ${value}` : "Enter the PIN from your moderator."}
      </p>
    </div>
  );
}

export const Controlled: Story = {
  render: () => <ControlledOTP />,
};

export const Disabled: Story = {
  render: () => (
    <InputOTP aria-label="Verification code" maxLength={6} disabled value="482913">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
};
