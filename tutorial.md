# Llama cpp Tutorial
## Install Dependancies
`pnpm add node-llama-cpp@3 @langchain/community @langchain/core`
## Initialize Model
`const model = await LlamaCpp.initialize({ modelPath: './model' });`
## Invoke it
`const response = await model.invoke("Hi there");`

