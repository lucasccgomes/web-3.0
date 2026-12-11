# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a script that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat run scripts/deploy.js
```

## Remote deployment configuration

Local Hardhat tasks do not require credentials. For the optional legacy Goerli network, export `GOERLI_RPC_URL` and `DEPLOYER_PRIVATE_KEY` in your shell. The example file lists the required variables; Hardhat does not load it automatically. Never commit private keys. Goerli is a legacy test network and availability is not guaranteed.
