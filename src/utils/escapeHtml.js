// Экранирует спецсимволы HTML, чтобы данные (название товара и т.п.)
// вставлялись в innerHTML как текст, а не как разметка/скрипт (защита от XSS).
export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
