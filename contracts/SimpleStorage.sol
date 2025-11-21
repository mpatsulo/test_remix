// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private storedData;

    event DataChanged(address indexed changer, uint256 newValue);

    // Функция для установки значения
    function set(uint256 x) public {
        storedData = x;
        // Вызываем event с адресом вызывающего и новым значением
        emit DataChanged(msg.sender, x);
    }

    function get() public view returns (uint256) {
        return storedData;
    }
}
