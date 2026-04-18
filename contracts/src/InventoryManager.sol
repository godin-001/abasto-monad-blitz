// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface IMedicationRegistry {
    function getPresentation(uint256 presentationId)
        external
        view
        returns (
            uint256 id,
            uint256 medicationId,
            string memory form,
            string memory strength,
            string memory packageDescription,
            bool exists
        );
}

interface IParticipantRegistry {
    function hospitals(uint256 hospitalId)
        external
        view
        returns (uint256 id, string memory name, string memory location, bool exists);

    function suppliers(uint256 supplierId)
        external
        view
        returns (uint256 id, string memory name, string memory category, bool exists);
}

contract InventoryManager {
    struct InventoryRecord {
        uint256 hospitalId;
        uint256 presentationId;
        uint256 quantity;
    }

    struct Movement {
        uint256 id;
        uint256 hospitalId;
        uint256 supplierId;
        uint256 presentationId;
        uint256 quantity;
        uint256 timestamp;
        string movementType;
        string movementReference;
    }

    IMedicationRegistry public medicationRegistry;
    IParticipantRegistry public participantRegistry;

    uint256 public movementCount;

    mapping(bytes32 => InventoryRecord) public inventory;
    mapping(uint256 => Movement) public movements;
    mapping(uint256 => uint256[]) public hospitalMovements;

    event InventoryUpdated(uint256 indexed hospitalId, uint256 indexed presentationId, uint256 quantity);
    event MovementRecorded(
        uint256 indexed movementId,
        uint256 indexed hospitalId,
        uint256 indexed supplierId,
        uint256 presentationId,
        uint256 quantity,
        string movementType
    );

    constructor(address medicationRegistryAddress, address participantRegistryAddress) {
        medicationRegistry = IMedicationRegistry(medicationRegistryAddress);
        participantRegistry = IParticipantRegistry(participantRegistryAddress);
    }

    function recordInboundMovement(
        uint256 hospitalId,
        uint256 supplierId,
        uint256 presentationId,
        uint256 quantity,
        string memory movementReference
    ) external returns (uint256) {
        (, , , , , bool presentationExists) = medicationRegistry.getPresentation(presentationId);
        (, , , bool hospitalExists) = participantRegistry.hospitals(hospitalId);
        (, , , bool supplierExists) = participantRegistry.suppliers(supplierId);

        require(presentationExists, "Presentation does not exist");
        require(hospitalExists, "Hospital does not exist");
        require(supplierExists, "Supplier does not exist");
        require(quantity > 0, "Quantity must be greater than zero");

        bytes32 inventoryKey = keccak256(abi.encodePacked(hospitalId, presentationId));
        inventory[inventoryKey].hospitalId = hospitalId;
        inventory[inventoryKey].presentationId = presentationId;
        inventory[inventoryKey].quantity += quantity;

        movementCount++;
        movements[movementCount] = Movement({
            id: movementCount,
            hospitalId: hospitalId,
            supplierId: supplierId,
            presentationId: presentationId,
            quantity: quantity,
            timestamp: block.timestamp,
            movementType: "INBOUND",
            movementReference: movementReference
        });
        hospitalMovements[hospitalId].push(movementCount);

        emit InventoryUpdated(hospitalId, presentationId, inventory[inventoryKey].quantity);
        emit MovementRecorded(movementCount, hospitalId, supplierId, presentationId, quantity, "INBOUND");
        return movementCount;
    }

    function getInventory(uint256 hospitalId, uint256 presentationId) external view returns (uint256) {
        bytes32 inventoryKey = keccak256(abi.encodePacked(hospitalId, presentationId));
        return inventory[inventoryKey].quantity;
    }

    function getHospitalMovementIds(uint256 hospitalId) external view returns (uint256[] memory) {
        return hospitalMovements[hospitalId];
    }

    function getMovement(uint256 movementId) external view returns (Movement memory) {
        return movements[movementId];
    }
}
