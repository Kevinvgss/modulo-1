export function calcularMedia(array) {
    if (array.length === 0) {
        return null;
    }
    const suma = array.reduce((acc, num) => acc + num, 0);
    return suma / array.length;
}
export function calcularMediana(array) {
    if (array.length === 0) {
        return null;
    }
    const ordenado = [...array].sort((a, b) => a - b);
    const mitad = Math.floor(ordenado.length / 2);
    return ordenado[mitad] ?? null;
}
export function filtrarAtipicos(array, limite) {
    return array.filter(num => num <= limite);
}
//# sourceMappingURL=math-utils.js.map