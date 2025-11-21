const { expect } = require("chai");

describe("SimpleStorage", function () {
    let SimpleStorage, simpleStorage, owner;

    beforeEach(async function () {
        // Деплоим контракт перед каждым тестом
        SimpleStorage = await ethers.getContractFactory("SimpleStorage");
        simpleStorage = await SimpleStorage.deploy();
        [owner] = await ethers.getSigners(); // Получаем аккаунты
    });

    it("Должен эмитить event при set", async function () {
        // Ожидаем event "DataChanged" с правильными параметрами
        await expect(simpleStorage.set(42))
            .to.emit(simpleStorage, "DataChanged")
            .withArgs(owner.address, 42); // Адрес вызывающего и значение
    });

    it("Должен возвращать правильное значение при get", async function () {
        await simpleStorage.set(42);
        expect(await simpleStorage.get()).to.equal(42);
    });

});
