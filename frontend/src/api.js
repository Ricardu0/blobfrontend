// src/api.js

// Centralizamos a URL aqui. Se mudar no Render, muda só aqui!
export const API_BASE_URL = "https://blobbackend-rgyk.onrender.com";

/**
 * Função global para simplificar o fetch
 */
export async function apiFetch(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.erro || 'Erro na requisição');
    }

    return response.json();
}