// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "forge-std/Script.sol";
import "../src/MedicationRegistry.sol";
import "../src/ParticipantRegistry.sol";
import "../src/InventoryManager.sol";

contract DeployScript is Script {
    function run() external {
        vm.startBroadcast();

        MedicationRegistry medicationRegistry = new MedicationRegistry();
        ParticipantRegistry participantRegistry = new ParticipantRegistry();
        InventoryManager inventoryManager = new InventoryManager(
            address(medicationRegistry),
            address(participantRegistry)
        );

        console.log("MedicationRegistry deployed at:", address(medicationRegistry));
        console.log("ParticipantRegistry deployed at:", address(participantRegistry));
        console.log("InventoryManager deployed at:", address(inventoryManager));

        vm.stopBroadcast();
    }
}
