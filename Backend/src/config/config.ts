import dotenv from "dotenv";

dotenv.config();


const config= {
    cohereApiKey: process.env.COHERE_API_KEY || "",
    googleApiKey: process.env.GEMINI_API_KEY || "",
    mistralApiKey: process.env.MISTRAL_API_KEY || "",
}; 

export default config;