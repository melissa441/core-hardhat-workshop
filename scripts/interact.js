const { ethers } = require("hardhat");
async function main() {
const contractAddress = "0x6d08DD475217C47Fe480a0658F63b43Eb27A26e5";
const HelloCore = await ethers.getContractAt("HelloCore",
contractAddress);
console.log("Message:", await HelloCore.message());
const tx = await HelloCore.setMessage("Core is awesome!");
await tx.wait();
console.log("Updated message:", await HelloCore.message());
}
main().catch((error) => {
console.error(error);
process.exitCode = 1;
});