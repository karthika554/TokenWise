import type {Model,Provider} from '../types';
// USD per 1M tokens. Snapshot for coursework; see PRICING_SOURCES.md and verify before production.
export const models:Model[]=[
{id:'gpt-6.3-astra',name:'GPT-6.3 Astra',provider:'OpenAI',tier:3,input:8,output:40,cachedInput:.4,batchDiscount:.5,source:'https://developers.openai.com/api/docs/pricing'},
{id:'gpt-6.1-sol',name:'GPT-6.1 Sol',provider:'OpenAI',tier:2,input:2,output:10,cachedInput:.1,batchDiscount:.5,source:'https://developers.openai.com/api/docs/pricing'},
{id:'gpt-6-luna',name:'GPT-6 Luna',provider:'OpenAI',tier:1,input:.1,output:.5,cachedInput:.01,batchDiscount:.5,source:'https://developers.openai.com/api/docs/pricing'},
{id:'claude-fable-5-2',name:'Claude Fable 5.2',provider:'Anthropic',tier:3,input:8,output:40,cachedInput:.2,batchDiscount:.5,source:'https://platform.claude.com/docs/en/about-claude/pricing'},
{id:'claude-sonnet-5-5',name:'Claude Sonnet 5.5',provider:'Anthropic',tier:2,input:2,output:10,cachedInput:.1,batchDiscount:.5,source:'https://platform.claude.com/docs/en/about-claude/pricing'},
{id:'claude-haiku-5-5',name:'Claude Haiku 5.5',provider:'Anthropic',tier:1,input:.1,output:.5,cachedInput:.01,batchDiscount:.5,source:'https://platform.claude.com/docs/en/about-claude/pricing'},
{id:'gemini-4-carbon',name:'Gemini 4 Carbon',provider:'Google Gemini',tier:3,input:4,output:20,cachedInput:.2,batchDiscount:.5,source:'https://ai.google.dev/gemini-api/docs/pricing'},
{id:'gemini-3-8-flash',name:'Gemini 3.8 Flash',provider:'Google Gemini',tier:2,input:.75,output:3.75,cachedInput:.075,batchDiscount:.5,source:'https://ai.google.dev/gemini-api/docs/pricing'},
{id:'gemini-3-1-flash-lite',name:'Gemini 3.1 Flash-Lite',provider:'Google Gemini',tier:1,input:.25,output:1.5,cachedInput:.025,batchDiscount:.5,source:'https://ai.google.dev/gemini-api/docs/pricing'},
{id:'mistral-large-4',name:'Mistral Large 4',provider:'Mistral',tier:3,input:.7,output:2.1,batchDiscount:.5,source:'https://docs.mistral.ai/getting-started/models/'},
{id:'mistral-5-flash',name:'Mistral 5 Flash',provider:'Mistral',tier:2,input:.21,output:.6,batchDiscount:.5,source:'https://docs.mistral.ai/getting-started/models/'},
{id:'ministral-3-3b',name:'Ministral 3 3B',provider:'Mistral',tier:1,input:.1,output:.1,batchDiscount:.5,source:'https://docs.mistral.ai/getting-started/models/'},
{id:'deepseek-v4-pro',name:'DeepSeek V4 Pro',provider:'DeepSeek',tier:3,input:1.32,output:3.96,cachedInput:.044,batchDiscount:.5,source:'https://api-docs.deepseek.com/quick_start/pricing'},
{id:'deepseek-v4-flash',name:'DeepSeek V4.1 Flash',provider:'DeepSeek',tier:2,input:.3,output:1.2,cachedInput:.006,batchDiscount:.5,source:'https://api-docs.deepseek.com/quick_start/pricing'},
{id:'deepseek-chat',name:'DeepSeek Chat',provider:'DeepSeek',tier:1,input:.14,output:.28,cachedInput:.014,batchDiscount:.5,source:'https://api-docs.deepseek.com/quick_start/pricing'},
{id:'gpt-oss-120b',name:'GPT OSS 120B (Groq)',provider:'Groq',tier:3,input:.33,output:.71,cachedInput:.17,source:'https://console.groq.com/docs/models'},
{id:'gpt-oss-20b',name:'GPT OSS 20B (Groq)',provider:'Groq',tier:2,input:.17,output:.36,source:'https://console.groq.com/docs/models'},
{id:'llama-3-2-1b',name:'Llama 3.2 1B (Groq)',provider:'Groq',tier:1,input:.04,output:.04,source:'https://console.groq.com/docs/model/llama-3.2-1b-preview'}
];
export const providers:Provider[]=['OpenAI','Anthropic','Google Gemini','Mistral','DeepSeek','Groq'];
export const qualityTier=(q:string):number=>q==='Must stay frontier'?3:q==='Good enough'?2:1;
