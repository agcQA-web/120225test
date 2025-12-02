import type { Meta, StoryObj } from "@storybook/react";
import Test from "@/components/Test";

const meta: Meta<typeof Test> = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    header1: {
      control: { type: "text" },
      description: "Text content for the main header (h1)",
    },
    header2: {
      control: { type: "text" },
      description: "Text content for the secondary header (h2)",
    },
    header3: {
      control: { type: "text" },
      description: "Text content for the tertiary header (h3)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Test>;

/**
 * Default header hierarchy with standard text content.
 * Shows the component with default header text values, demonstrating the visual hierarchy from h1 to h3.
 */
export const Default: Story = {
  args: {
    header1: "Header 1",
    header2: "Header 2",
    header3: "Header 3",
  },
};

/**
 * Header hierarchy with custom meaningful content.
 * Demonstrates the component with realistic, meaningful header content showing how it would appear in a real application.
 */
export const CustomContent: Story = {
  args: {
    header1: "Welcome to Our Platform",
    header2: "Getting Started Guide",
    header3: "Step 1: Setup",
  },
};

/**
 * Headers with longer text content to test layout behavior.
 * Tests how the component handles longer text content and potential layout issues with the fixed height styling.
 */
export const LongText: Story = {
  args: {
    header1: "This is a very long header that might wrap or overflow",
    header2: "Secondary header with extended content to test layout",
    header3: "Tertiary header also with longer text content",
  },
};
