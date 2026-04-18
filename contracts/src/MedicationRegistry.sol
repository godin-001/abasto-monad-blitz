// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract MedicationRegistry {
    struct Medication {
        uint256 id;
        string name;
        string activeIngredient;
        bool exists;
    }

    struct Presentation {
        uint256 id;
        uint256 medicationId;
        string form;
        string strength;
        string packageDescription;
        bool exists;
    }

    uint256 public medicationCount;
    uint256 public presentationCount;

    mapping(uint256 => Medication) public medications;
    mapping(uint256 => Presentation) public presentations;
    mapping(uint256 => uint256[]) public medicationPresentations;

    event MedicationRegistered(uint256 indexed medicationId, string name, string activeIngredient);
    event PresentationRegistered(uint256 indexed presentationId, uint256 indexed medicationId, string form, string strength);

    function registerMedication(string memory name, string memory activeIngredient) external returns (uint256) {
        medicationCount++;
        medications[medicationCount] = Medication({
            id: medicationCount,
            name: name,
            activeIngredient: activeIngredient,
            exists: true
        });

        emit MedicationRegistered(medicationCount, name, activeIngredient);
        return medicationCount;
    }

    function registerPresentation(
        uint256 medicationId,
        string memory form,
        string memory strength,
        string memory packageDescription
    ) external returns (uint256) {
        require(medications[medicationId].exists, "Medication does not exist");

        presentationCount++;
        presentations[presentationCount] = Presentation({
            id: presentationCount,
            medicationId: medicationId,
            form: form,
            strength: strength,
            packageDescription: packageDescription,
            exists: true
        });
        medicationPresentations[medicationId].push(presentationCount);

        emit PresentationRegistered(presentationCount, medicationId, form, strength);
        return presentationCount;
    }

    function getMedicationPresentationIds(uint256 medicationId) external view returns (uint256[] memory) {
        return medicationPresentations[medicationId];
    }

    function getMedication(uint256 medicationId) external view returns (Medication memory) {
        return medications[medicationId];
    }

    function getPresentation(uint256 presentationId) external view returns (Presentation memory) {
        return presentations[presentationId];
    }
}
