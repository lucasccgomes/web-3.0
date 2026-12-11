const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Transactions", function () {
  let transactions;
  let sender;
  let receiver;

  beforeEach(async function () {
    [sender, receiver] = await ethers.getSigners();
    const Transactions = await ethers.getContractFactory("Transactions");
    transactions = await Transactions.deploy();
    await transactions.deployed();
  });

  it("starts with no transactions", async function () {
    expect(await transactions.getTransactionCount()).to.equal(0);
    expect(await transactions.getAllTransactions()).to.have.length(0);
  });

  it("records transaction metadata and emits a Transfer event", async function () {
    const amount = ethers.utils.parseEther("1");
    const tx = await transactions.connect(sender).addToBlockchain(
      receiver.address, amount, "Hello", "test"
    );
    const receipt = await tx.wait();
    const block = await ethers.provider.getBlock(receipt.blockNumber);
    await expect(tx).to.emit(transactions, "Transfer").withArgs(
      sender.address, receiver.address, amount, "Hello", block.timestamp, "test"
    );
    const records = await transactions.getAllTransactions();
    expect(records).to.have.length(1);
    expect(records[0].sender).to.equal(sender.address);
    expect(records[0].receiver).to.equal(receiver.address);
    expect(records[0].amount).to.equal(amount);
    expect(records[0].message).to.equal("Hello");
    expect(records[0].keyword).to.equal("test");
    expect(await transactions.getTransactionCount()).to.equal(1);
  });

  it("counts multiple recorded transactions", async function () {
    await transactions.addToBlockchain(receiver.address, 1, "first", "one");
    await transactions.addToBlockchain(receiver.address, 2, "second", "two");
    expect(await transactions.getTransactionCount()).to.equal(2);
    expect(await transactions.getAllTransactions()).to.have.length(2);
  });
});
