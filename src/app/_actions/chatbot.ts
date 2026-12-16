'use server';

import { getChatbotResponse, ChatbotConfig } from '@/services/chatbotService';

export interface ChatbotActionResponse {
    success: boolean;
    message: string;
    error?: string;
    conversationId?: string;
}

export async function getChatbotResponseAction(
    userMessage: string,
    customConfig?: Partial<ChatbotConfig>,
    conversationId?: string
): Promise<ChatbotActionResponse> {
    if (process.env.CHATBOT_ENABLED?.trim().toLowerCase() !== "true") {
        return {
            success: false,
            message: 'The virtual assistant is temporarily unavailable. Please contact the school directly.',
            error: 'Chatbot is disabled',
        };
    }

    try {
        const response = await getChatbotResponse(userMessage, customConfig, conversationId);
        return response;
    } catch (error) {
        console.error('Chatbot action error:', error);
        return {
            success: false,
            message: 'Sorry, I encountered an error. Please try again.',
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}
