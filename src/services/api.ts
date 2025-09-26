import axios from 'axios';

// Configuração da instância do axios para comunicação com a API
export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API
});