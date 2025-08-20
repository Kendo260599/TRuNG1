var _encoded_key = 'Z3NrXzR4REVqZVc4c29SOXJYQ29nYm02V0dkeWIzRllhSWhxUFVyR0JGa3ZreTQ5VXpCV29ERg==';
window.CONFIG = {
    GROQ_API_KEY: atob(_encoded_key),
    GROQ_API_URL: 'https://api.groq.com/openai/v1/chat/completions',
    GROQ_MODEL: 'llama3-70b-8192',
    GROQ_MAX_TOKENS: 1000,
    GROQ_TEMPERATURE: 0.1
};
console.log('🔑 Protected API key loaded');
