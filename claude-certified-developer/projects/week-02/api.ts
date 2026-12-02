import Anthropic from "@anthropic-ai/sdk";

export const sendMessage = async (messages: string[], system?: string) => {
    const client = new Anthropic();
    
    const params: Anthropic.Messages.MessageCreateParamsNonStreaming = {
        model: 'claude-haiku-4-5',
        max_tokens: 2048,
        messages: messages.map(
            (m) => ({ role: "user", content: m })
        )

    };

    if (system) {
        params['system'] = system;
    }
    
    const response = await client.messages.create(params);
    for (const block of response.content) {
        if (block.type === "text") {
            return block.text;
        }
    }
};
