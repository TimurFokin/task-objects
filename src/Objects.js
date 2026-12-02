/*
  В функцию personUpdate() приходят данные в виде объекта...
*/
export function personUpdate(data) {
    // Проверяем, женщина ли это
    if (data.gender === 'female') {
        // Удаляем свойство age, если оно есть
        delete data.age;
    }
    // Проверяем, мужчина ли это
    else if (data.gender === 'male') {
        // Если нет свойства income, добавляем его
        if (!('income' in data)) {
            data.income = 100000;
        }
    }
    return data;
}

/*
  В функцию objectFieldsList приходят три объекта...
*/
export function objectFieldsList(obj1, obj2, obj3) {
    // Собираем все ключи из трех объектов в один массив
    const allKeys = [
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ];

    // Используем Set, чтобы убрать дубликаты, и сортируем по алфавиту
    return [...new Set(allKeys)].sort();
}

/*
  Верните в результате работы функции массив с клонами объекта obj.
*/
export function objectClone(obj, count) {
    const clones = [];

    for (let i = 0; i < count; i++) {
        // Используем structuredClone для глубокого клонирования (включая вложенные объекты)
        // Если среда не поддерживает structuredClone, можно использовать JSON.parse(JSON.stringify(obj))
        const clone = structuredClone(obj);

        // Добавляем поле id (порядковый номер)
        clone.id = i;

        clones.push(clone);
    }

    return clones;
}
