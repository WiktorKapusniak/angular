interface ApiData {
  id: number;
  name: string;
  email: string;
}

async function fetchWithRetries(url: string, retries: number): Promise<any> {
  let counter: number = 0;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result: ApiData = await response.json();
    return result;
  } catch (error) {
    counter++;
    console.warn(`Próba ${counter} nieudana: ${(error as Error).message}`);

    if (counter === retries) {
      throw new Error(`Nie udało się pobrać danych po ${retries} próbach`);
    }

    await new Promise((res) => setTimeout(res, 1000));
  }
}

fetchWithRetries("https://api.example.com/data", 3)
  .then((data) => console.log(data))
  .catch((error) => console.error("Failed to fetch data:", error));
