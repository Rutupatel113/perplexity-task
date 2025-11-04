import Message from './Message';

export default {
  title: 'Components/Message',
  component: Message,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export const UserMessage = {
  args: {
    sender: 'user',
    text: 'Hello! This is a user message.',
  },
};

export const AssistantMessage = {
  args: {
    sender: 'assistant',
    text: 'Hello! This is an assistant message.',
  },
};

export const LongMessage = {
  args: {
    sender: 'assistant',
    text: 'This is a longer message that demonstrates how the component handles multiple lines of text. It should wrap nicely and maintain the proper styling.',
  },
};
