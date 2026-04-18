# Abasto Contracts

## Requisitos

- Foundry instalado
- Wallet con fondos en Monad testnet
- Variable `PRIVATE_KEY` configurada

## Variables de entorno

Copia `.env.example` a `.env` y completa:

```bash
cp .env.example .env
```

## Deploy en Monad testnet

```bash
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url $MONAD_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast
```

## Verificación

Después del deploy, usa el flujo de verificación de Monad para cada contrato.
