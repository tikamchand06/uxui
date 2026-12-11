import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire";

const meta: Meta<typeof Questionnaire> = {
  title: "Chat/Questionnaire",
  component: Questionnaire,
};
export default meta;

type Story = StoryObj<typeof Questionnaire>;

export const Default: Story = {
  render: () => (
    <Questionnaire className="w-[32rem]" shortcuts="letters" onSubmit={(e) => e.preventDefault()}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="method" required>
        <QuestionnaireTitle>Which study type should I set up?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick the method that best fits your research question.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="usability">
            Usability test
            <QuestionnaireChoiceDescription>Watch participants complete tasks.</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="survey">
            Survey
            <QuestionnaireChoiceDescription>Collect structured answers at scale.</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="card-sort">
            Card sort
            <QuestionnaireChoiceDescription>Learn how people group information.</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>Choose a study type.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="devices" multiple>
        <QuestionnaireTitle>Which devices should participants use?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="desktop">Desktop</QuestionnaireChoice>
          <QuestionnaireChoice value="mobile">Mobile</QuestionnaireChoice>
          <QuestionnaireChoice value="tablet">Tablet</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="participants">
        <QuestionnaireTitle>How many participants?</QuestionnaireTitle>
        <QuestionnaireInput type="number" placeholder="8" aria-label="Number of participants" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
};

export const SingleQuestion: Story = {
  render: () => (
    <Questionnaire className="w-[32rem]" onSubmit={(e) => e.preventDefault()}>
      <QuestionnaireItem name="goal">
        <QuestionnaireTitle>What is the main goal of this study?</QuestionnaireTitle>
        <QuestionnaireInput placeholder="e.g. Find friction in checkout" aria-label="Study goal" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit>Continue</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  ),
};
