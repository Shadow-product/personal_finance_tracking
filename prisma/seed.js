// prisma/seed.js
import { prisma } from "../src/config/prisma.js";
import { hashPassword } from "../src/services/passwordService.js";

const SEED_PREFIX = "[SEED]";

async function main() {
    console.log("Начало заполнения базы данных...");

    // 1. Создание пользователей

    const testUsers = [
        {
            name: "Тихон Грачёв",
            email: "tikhon@example.com",
            password: "Tikhon12345",
            role: "user"
        },
        {
            name: "Александр Волков",
            email: "aleksandr@example.com",
            password: "Aleksandr12345",
            role: "user"
        },
        {
            name: "Admin",
            email: "admin@example.com",
            password: "Admin12345",
            role: "admin"
        }
    ];

    const users = {};

    for (const item of testUsers) {
        const passwordHash = await hashPassword(item.password);

        const user = await prisma.user.upsert({
            where: {
                email: item.email
            },
            update: {
                name: item.name,
                passwordHash,
                role: item.role
            },
            create: {
                name: item.name,
                email: item.email,
                passwordHash,
                role: item.role
            }
        });

        users[item.email] = user;
    }

    console.log("Пользователи созданы.");

    // 2. Создание категорий

    const categoryNames = [
        "Продукты",
        "Транспорт",
        "Развлечения",
        "Здоровье",
        "Образование",
        "Зарплата",
        "Фриланс",
        "Покупки",
        "Коммунальные услуги",
        "Переводы"
    ];

    const categories = {};

    for (const name of categoryNames) {
        const category = await prisma.category.upsert({
            where: {
                name
            },
            update: {},
            create: {
                name
            }
        });

        categories[name] = category;
    }

    console.log("Категории созданы.");

    // 3. Создание счетов

    const accountData = [
        {
            name: "Основная карта Kaspi",
            balance: 450000,
            userEmail: "tikhon@example.com"
        },
        {
            name: "Накопительный счёт",
            balance: 1200000,
            userEmail: "tikhon@example.com"
        },
        {
            name: "Наличные",
            balance: 35000,
            userEmail: "aleksandr@example.com"
        },
        {
            name: "Зарплатная карта",
            balance: 280000,
            userEmail: "aleksandr@example.com"
        },
        {
            name: "Сберегательный счёт",
            balance: 750000,
            userEmail: "tikhon@example.com"
        }
    ];

    const accounts = {};

    for (const item of accountData) {
        const user = users[item.userEmail];

        let account = await prisma.account.findFirst({
            where: {
                name: item.name,
                userId: user.id
            }
        });

        if (account) {
            account = await prisma.account.update({
                where: {
                    id: account.id
                },
                data: {
                    balance: item.balance
                }
            });
        } else {
            account = await prisma.account.create({
                data: {
                    name: item.name,
                    balance: item.balance,
                    userId: user.id
                }
            });
        }

        accounts[item.name] = account;
    }

    console.log("Счета созданы.");

    // 4. Создание транзакций

    const transactionData = [
        {
            amount: 15000,
            description: "Покупка продуктов",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Основная карта Kaspi",
            categoryName: "Продукты"
        },
        {
            amount: 2500,
            description: "Поездка на такси",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Основная карта Kaspi",
            categoryName: "Транспорт"
        },
        {
            amount: 8000,
            description: "Покупка билетов в кино",
            type: "expense",
            userEmail: "aleksandr@example.com",
            accountName: "Основная карта Kaspi",
            categoryName: "Развлечения"
        },
        {
            amount: 500000,
            description: "Заработная плата",
            type: "income",
            userEmail: "aleksandr@example.com",
            accountName: "Основная карта Kaspi",
            categoryName: "Зарплата"
        },
        {
            amount: 35000,
            description: "Онлайн-курс программирования",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Основная карта Kaspi",
            categoryName: "Образование"
        },
        {
            amount: 12000,
            description: "Покупка одежды",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Основная карта Kaspi",
            categoryName: "Покупки"
        },
        {
            amount: 280000,
            description: "Заработная плата",
            type: "income",
            userEmail: "tikhon@example.com",
            accountName: "Зарплатная карта",
            categoryName: "Зарплата"
        },
        {
            amount: 5000,
            description: "Покупка продуктов",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Зарплатная карта",
            categoryName: "Продукты"
        },
        {
            amount: 3000,
            description: "Общественный транспорт",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Зарплатная карта",
            categoryName: "Транспорт"
        },
        {
            amount: 15000,
            description: "Медицинские услуги",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Зарплатная карта",
            categoryName: "Здоровье"
        },
        {
            amount: 25000,
            description: "Выполнение проекта",
            type: "income",
            userEmail: "aleksandr@example.com",
            accountName: "Зарплатная карта",
            categoryName: "Фриланс"
        },
        {
            amount: 10000,
            description: "Оплата коммунальных услуг",
            type: "expense",
            userEmail: "tikhon@example.com",
            accountName: "Зарплатная карта",
            categoryName: "Коммунальные услуги"
        }
    ];

    // Удаляем только транзакции, созданные этим seed.js

    await prisma.transaction.deleteMany({
        where: {
            description: {
                startsWith: SEED_PREFIX
            }
        }
    });

    for (const item of transactionData) {
        const user = users[item.userEmail];
        const account = accounts[item.accountName];
        const category = categories[item.categoryName];

        await prisma.transaction.create({
            data: {
                amount: item.amount,
                description: `${SEED_PREFIX} ${item.description}`,
                type: item.type,
                userId: user.id,
                accountId: account.id,
                categoryId: category.id
            }
        });
    }

    console.log("Транзакции созданы.");

    console.log("Заполнение базы данных завершено!");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error(`Ошибка заполнения базы данных ${error}`);
        await prisma.$disconnect();
        process.exit(1);
    });