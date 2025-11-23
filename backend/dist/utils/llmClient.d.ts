export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}
export interface ChatRequest {
    model_name?: string;
    model_provider?: string;
    system_prompt?: string;
    messages: ChatMessage[];
    allow_search?: boolean;
}
export interface ChatResponse {
    content: string;
    model: string;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}
declare class LLMClient {
    private openai;
    constructor();
    chat(request: ChatRequest): Promise<ChatResponse>;
    isAvailable(): boolean;
}
declare const _default: LLMClient;
export default _default;
//# sourceMappingURL=llmClient.d.ts.map