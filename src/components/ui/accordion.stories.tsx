import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

const meta: Meta<typeof Accordion> = {
  title: "Data Display/Accordion",
  component: Accordion,
};
export default meta;

type Story = StoryObj<typeof Accordion>;

const faqs = [
  {
    value: "recruit",
    question: "How are participants recruited?",
    answer: "Participants come from our global panel and are screened against your study criteria before they join.",
  },
  {
    value: "duration",
    question: "How long does an unmoderated study take?",
    answer: "Most studies reach their target of 20 participants within 24 to 48 hours of launch.",
  },
  {
    value: "recordings",
    question: "Can I download session recordings?",
    answer: "Yes. Recordings and transcripts can be exported from the results page once a session is complete.",
  },
];

export const Default: Story = {
  render: () => (
    <Accordion className="w-96" defaultValue={["recruit"]}>
      {faqs.map((f) => (
        <AccordionItem key={f.value} value={f.value}>
          <AccordionTrigger>{f.question}</AccordionTrigger>
          <AccordionContent>{f.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion className="w-96" multiple defaultValue={["recruit", "duration"]}>
      {faqs.map((f) => (
        <AccordionItem key={f.value} value={f.value}>
          <AccordionTrigger>{f.question}</AccordionTrigger>
          <AccordionContent>{f.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const DisabledItem: Story = {
  render: () => (
    <Accordion className="w-96">
      {faqs.map((f, i) => (
        <AccordionItem key={f.value} value={f.value} disabled={i === 2}>
          <AccordionTrigger>{f.question}</AccordionTrigger>
          <AccordionContent>{f.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};
