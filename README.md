RandaCore Hardhat Project

This repository contains Solidity smart contracts and a Hardhat setup to compile, test, deploy, and interact with them. The primary contract in this project is RandaCore, alongside example contracts like Lock and an optional Ignition module.

Prerequisites

Before getting started, ensure you have:

Node.js
 (v18+ recommended) and npm installed.

An EVM account private key with test funds if deploying to a public testnet.

Installation

Clone the repository and install dependencies:

npm install

Environment Variables

Create a .env file in the project root with the following:

PRIVATE_KEY=your_private_key_here
RANDA_CONTRACT_ADDRESS=0xYourDeployedContractAddress


Note: The coretestnet network is preconfigured in hardhat.config.js and reads PRIVATE_KEY from .env.

Compile Contracts

To compile the Solidity smart contracts:

npx hardhat compile

Run Tests

Run the sample tests (for the Lock contract, included as an example):

npx hardhat test

Run a Local Node (Optional)

If you want to run a local Ethereum node for testing:

npx hardhat node

Deploy RandaCore
Deploy to Localhost

Make sure your local node is running, then execute:

npx hardhat run scripts/deploy.js --network localhost


You should see an output similar to:

Contract deployed to: 0x62096554ECDC6160DCF07Bda63569859feD55598

Deploy to Core Testnet

Ensure your PRIVATE_KEY has test funds:

npx hardhat run scripts/deploy.js --network coretestnet


After deployment, copy the printed contract address and update your .env file:

RANDA_CONTRACT_ADDRESS=0xYourNewDeployedAddress

Interact with RandaCore

Once the contract is deployed, you can interact with it using the provided script.

Core Testnet
npx hardhat run scripts/interact.js --network coretestnet

Local Node
npx hardhat run scripts/interact.js --network localhost


Ensure that RANDA_CONTRACT_ADDRESS in .env matches the deployed contract address.

Project Structure
├─ contracts/          # Solidity smart contracts
│   ├─ RandaCore.sol
│   └─ Lock.sol
├─ scripts/            # Deployment and interaction scripts
│   ├─ deploy.js
│   └─ interact.js
├─ test/               # Sample tests for contracts
├─ hardhat.config.js   # Hardhat configuration
└─ .env                # Environment variables 

Screenshots
![alt text](./image.png)
![alt text](./image-1.png)