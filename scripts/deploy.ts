import { ethers } from "hardhat"; // Remix поддерживает ethers.js

async function main() {
    console.log("Деплоим SimpleStorage...");

    // Получаем фабрику контракта
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage");

    // Деплоим контракт
    const simpleStorage = await SimpleStorage.deploy();
    await simpleStorage.deployed();

    console.log("SimpleStorage деплоен по адресу:", simpleStorage.address);
    console.log("Вызываем set(1)...");
    const tx = await simpleStorage.set(1);
    await tx.wait();

    console.log("Транзакция выполнена. Event в логах Remix");
    console.log("Адрес контракта для тестов:", simpleStorage.address);
}

main().catch((error) => {
    console.error(error);
});
