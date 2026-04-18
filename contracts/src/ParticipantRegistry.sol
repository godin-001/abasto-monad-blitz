// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract ParticipantRegistry {
    struct Hospital {
        uint256 id;
        string name;
        string location;
        bool exists;
    }

    struct Supplier {
        uint256 id;
        string name;
        string category;
        bool exists;
    }

    uint256 public hospitalCount;
    uint256 public supplierCount;

    mapping(uint256 => Hospital) public hospitals;
    mapping(uint256 => Supplier) public suppliers;

    event HospitalRegistered(uint256 indexed hospitalId, string name, string location);
    event SupplierRegistered(uint256 indexed supplierId, string name, string category);

    function registerHospital(string memory name, string memory location) external returns (uint256) {
        hospitalCount++;
        hospitals[hospitalCount] = Hospital({
            id: hospitalCount,
            name: name,
            location: location,
            exists: true
        });

        emit HospitalRegistered(hospitalCount, name, location);
        return hospitalCount;
    }

    function registerSupplier(string memory name, string memory category) external returns (uint256) {
        supplierCount++;
        suppliers[supplierCount] = Supplier({
            id: supplierCount,
            name: name,
            category: category,
            exists: true
        });

        emit SupplierRegistered(supplierCount, name, category);
        return supplierCount;
    }

    function getHospital(uint256 hospitalId) external view returns (Hospital memory) {
        return hospitals[hospitalId];
    }

    function getSupplier(uint256 supplierId) external view returns (Supplier memory) {
        return suppliers[supplierId];
    }
}
