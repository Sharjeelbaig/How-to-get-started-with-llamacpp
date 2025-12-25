import { LlamaCpp } from "@langchain/community/llms/llama_cpp";

const modelPath = "gemma3";
const question = "What is the capital of Pakistan?";

const model = await LlamaCpp.initialize({ modelPath: modelPath });
const response = await model.invoke(question);
console.log(`${response}`);