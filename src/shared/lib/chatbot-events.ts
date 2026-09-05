export const CHATBOT_SEND_EVENT = "chatbot:send";

export function sendToChatbot(text: string) {
  window.dispatchEvent(new CustomEvent(CHATBOT_SEND_EVENT, { detail: text }));
}
