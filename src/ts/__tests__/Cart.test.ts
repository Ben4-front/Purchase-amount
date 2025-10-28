// __tests__/Cart.test.ts

import Cart from '../service/Cart';

// Тестовые данные для использования в тестах
const book = { id: 101, name: 'War and Peace', price: 2000 };
const musicAlbum = { id: 1008, name: 'Meteora', price: 900 };
const movie = { id: 1025, name: 'The Avengers', price: 500 };

describe('Cart', () => {
    let cart: Cart;

    // beforeEach будет выполняться перед каждым тестом, создавая чистую корзину
    beforeEach(() => {
        cart = new Cart();
    });

    test('should calculate total cost without discount', () => {
        cart.add(book); // 2000
        cart.add(musicAlbum); // 900
        expect(cart.totalCostWithoutDiscount()).toBe(2900);
    });

    test('should return 0 for total cost if cart is empty', () => {
        expect(cart.totalCostWithoutDiscount()).toBe(0);
    });

    test('should calculate total cost with a given discount', () => {
        cart.add(book); // 2000
        cart.add(movie); // 500
        // Total = 2500. 10% discount = 250. Final = 2250.
        expect(cart.totalCostWithDiscount(10)).toBe(2250);
    });
    
    test('should return 0 for discounted cost if cart is empty', () => {
        expect(cart.totalCostWithDiscount(50)).toBe(0);
    });

    test('should remove an item by its id', () => {
        cart.add(book);
        cart.add(musicAlbum);
        cart.add(movie);

        cart.removeItemById(1008); // Удаляем musicAlbum

        expect(cart.items).toEqual([book, movie]);
    });

    test('should not change the cart if removing a non-existent id', () => {
        cart.add(book);
        cart.add(movie);

        cart.removeItemById(9999); // ID, которого нет в корзине

        expect(cart.items).toEqual([book, movie]);
    });
});