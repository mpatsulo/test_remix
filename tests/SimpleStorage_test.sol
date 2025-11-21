pragma solidity ^0.8.0;
import "remix_tests.sol";
import "../contracts/SimpleStorage.sol";

contract SimpleStorageTest {
    SimpleStorage simpleStorage;

    function beforeEach() public {
        simpleStorage = new SimpleStorage();
    }

    function testSetAndEvent() public {
        simpleStorage.set(1);
        Assert.equal(simpleStorage.get(), 1, "The value should be 1");
    }

    function testSetAndEventNegative() public {
        simpleStorage.set(1);
        Assert.notEqual(simpleStorage.get(), 2, "The value should be 2");
    }
}