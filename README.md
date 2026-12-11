# Web 3.0

A learning project for recording Ethereum transaction metadata, built with React, Vite, Ethers.js, Solidity and Hardhat. Intended for local development and experimentation, not production or real funds.

## Requirements

- Node.js 22, npm and Yarn Classic (1.x)
- A browser with MetaMask or a compatible injected Ethereum wallet
- Three terminal sessions

## Local setup

Clone the repository:

```bash
git clone https://github.com/lucasccgomes/web-3.0.git
cd web-3.0
```

### 1. Start a local blockchain

```bash
cd smart_contract
npm ci
npx hardhat node
```

Keep this terminal running.

### 2. Deploy to the local blockchain

From the repository root, in another terminal:

```bash
cd smart_contract
npx hardhat run scripts/deploy.js --network localhost
```

Copy the deployed contract address printed in the terminal.

### 3. Run the frontend

From the repository root, in a third terminal:

```bash
cd client
corepack enable
yarn install --frozen-lockfile
cp .env.example .env
```

Set `VITE_CONTRACT_ADDRESS` in `client/.env` to the address printed in step 2. Optionally configure `VITE_GIPHY_API` for GIF search. Vite variables are public; never store private keys in them.

```bash
yarn dev
```

Open the URL printed by Vite (normally http://localhost:5173).

### 4. Connect a test wallet

Add the local Hardhat network to your browser wallet: RPC URL `http://127.0.0.1:8545`, chain ID `31337`, currency symbol ETH. Import a test account printed by your local Hardhat node. Use only local test accounts and funds; never use these keys on a public network. Connect the wallet in the application and use another local account as the recipient.

Restart Vite after changing the environment file. If the local blockchain is reset, redeploy the contract and update the address.

## Build and tests

```bash
cd smart_contract
npm ci
npx hardhat compile
npx hardhat test
```

From the repository root:

```bash
cd client
yarn install --frozen-lockfile
yarn build
```

The GitHub Actions workflow validates the frontend build and contract tests. Browser/wallet interaction still requires manual testing. The contract records metadata; the wallet sends the actual transfer separately, so these operations are not atomic.

## Security

No remote RPC or private key is required for local development. Previously published credentials must not be reused. See the smart contract README for optional legacy network configuration.

## License

See [LICENSE](LICENSE).
