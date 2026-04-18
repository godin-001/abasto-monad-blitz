# Abasto

Abasto es una plataforma de trazabilidad y estandarización de medicamentos para hospitales.

## MVP

- Registrar medicamentos
- Registrar presentaciones
- Registrar hospitales
- Registrar proveedores
- Registrar movimientos de inventario
- Consultar inventario e historial

## Estructura

- `contracts/`: contratos Solidity y scripts de deploy
- `frontend/`: interfaz en React/Vite

## Arquitectura Opción B

Separación por dominios:
- `MedicationRegistry`: catálogo de medicamentos y presentaciones
- `ParticipantRegistry`: hospitales y proveedores
- `InventoryManager`: movimientos de inventario e historial
