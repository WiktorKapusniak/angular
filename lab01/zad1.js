// Zadanie 1.
// Napisz funkcję processData (wykorzystując jeszcze czysty javascript), która przyjmuje jako argument tablicę obiektów,
//  gdzie każdy obiekt ma właściwości: id (liczba), name (string), value (liczba), active (boolean).
// Funkcja powinna zwrócić nowy obiekt, który zawiera:

// Suma wszystkich value obiektów, gdzie active jest true.
// Zmienioną tablicę z name obiektów, gdzie każdy name jest odwrócony (np. "John" → "nhoJ").
// Maksymalne id w tablicy.
// Sumę wartości value wszystkich obiektów, których name ma długość większą niż 3 litery.

const processData = (tablica) => {
  return tablica.reduce(
    (acc, res) => {
      if (res.active) {
        acc.sumActive += res.value;
      }

      acc.names_reversed.push(res.name.split("").reverse().join(""));

      // maksymalne id
      if (res.id > acc.max_id) {
        acc.max_id = res.id;
      }

      // suma value dla name.length > 3
      if (res.name.length > 3) {
        acc.sum_value += res.value;
      }

      return acc;
    },
    {
      sumActive: 0,
      names_reversed: [],
      max_id: 0,
      sum_value: 0,
    }
  );
};

const data = [
  { id: 1, name: "John", value: 10, active: true },
  { id: 2, name: "Ana", value: 5, active: false },
  { id: 3, name: "Michael", value: 20, active: true },
  { id: 4, name: "Sue", value: 15, active: true },
];

console.log(processData(data));
