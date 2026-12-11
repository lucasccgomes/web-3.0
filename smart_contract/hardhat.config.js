require('@nomiclabs/hardhat-waffle');

const rpcUrl = process.env.GOERLI_RPC_URL;
const privateKey = process.env.DEPLOYER_PRIVATE_KEY;

if (Boolean(rpcUrl) !== Boolean(privateKey)) {
  throw new Error('Set both GOERLI_RPC_URL and DEPLOYER_PRIVATE_KEY for remote deployments.');
}

module.exports = {
  solidity: '0.8.0',
  networks: rpcUrl && privateKey ? {
    goerli: {
      url: rpcUrl,
      accounts: [privateKey],
    },
  } : {},
};
