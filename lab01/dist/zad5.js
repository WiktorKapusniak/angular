"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function fetchWithRetries(url, retries) {
    let counter = 0;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    }
    catch (error) {
        counter++;
        console.warn(`Próba ${counter} nieudana: ${error.message}`);
        if (counter === retries) {
            throw new Error(`Nie udało się pobrać danych po ${retries} próbach`);
        }
        await new Promise((res) => setTimeout(res, 1000));
    }
}
fetchWithRetries("https://api.example.com/data", 3)
    .then((data) => console.log(data))
    .catch((error) => console.error("Failed to fetch data:", error));
//# sourceMappingURL=zad5.js.map