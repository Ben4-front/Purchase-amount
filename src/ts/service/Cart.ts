// src/Cart.ts

import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    // Метод для добавления объекта в корзину (из лекции)
    add(item: Buyable): void {
        this._items.push(item);
    }

    // Метод для получения списка объектов (из лекции)
    get items(): Buyable[] {
        return [...this._items]; 
    }

    /**
     * Считает суммарную стоимость всех товаров в корзине без учета скидки.
     * @returns {number} - Общая стоимость.
     */
    totalCostWithoutDiscount(): number {
        return this._items.reduce((sum, item) => sum + item.price, 0);
    }

    /**
     * Считает суммарную стоимость с учетом скидки.
     * @param {number} discount - Скидка в процентах (например, 10 для 10%).
     * @returns {number} - Итоговая стоимость со скидкой.
     */
    totalCostWithDiscount(discount: number): number {
        const total = this.totalCostWithoutDiscount();
        return total * (1 - discount / 100);
    }

    /**
     * Удаляет товар из корзины по его ID.
     * @param {number} id - Уникальный идентификатор товара для удаления.
     * @returns {void} - Функция ничего не возвращает.
     */
    removeItemById(id: number): void {
        this._items = this._items.filter(item => item.id !== id);
    }
}