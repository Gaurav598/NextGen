"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const openai_1 = __importDefault(require("openai"));
const config_1 = __importDefault(require("../config"));
class LLMClient {
    constructor() {
        this.openai = null;
        if (config_1.default.openaiApiKey) {
            this.openai = new openai_1.default({
                apiKey: config_1.default.openaiApiKey,
            });
        }
    }
    async chat(request) {
        if (!this.openai || !config_1.default.openaiApiKey) {
            throw new Error('OpenAI API key not configured');
        }
        const model = request.model_name || 'gpt-3.5-turbo';
        const messages = [];
        if (request.system_prompt) {
            messages.push({
                role: 'system',
                content: request.system_prompt,
            });
        }
        messages.push(...request.messages);
        try {
            const completion = await this.openai.chat.completions.create({
                model,
                messages: messages,
                max_tokens: 1000,
                temperature: 0.7,
            });
            const responseMessage = completion.choices[0]?.message?.content || '';
            return {
                content: responseMessage,
                model: completion.model,
                usage: completion.usage
                    ? {
                        prompt_tokens: completion.usage.prompt_tokens,
                        completion_tokens: completion.usage.completion_tokens,
                        total_tokens: completion.usage.total_tokens,
                    }
                    : undefined,
            };
        }
        catch (error) {
            console.error('OpenAI API Error:', error);
            throw new Error(`LLM request failed: ${error.message}`);
        }
    }
    isAvailable() {
        return this.openai !== null;
    }
}
exports.default = new LLMClient();
//# sourceMappingURL=llmClient.js.map