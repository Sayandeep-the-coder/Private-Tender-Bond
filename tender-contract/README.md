# Private Tender Bond Registry

A privacy-preserving smart contract built on the **Midnight Network** for managing secure and confidential tender bidding processes.

## Project Description

The **Private Tender Bond Registry** (PTB) is a decentralized application designed to facilitate fair and confidential bidding for contracts. Leveraging Midnight's zero-knowledge (ZK) technology, it allows companies to submit bids without revealing the amount to competitors or the public until the tender is closed and a winner is selected. This ensures the integrity of the bidding process and prevents price fixing or undercutting based on public information.

## What it does

This project implements a smart contract that manages the lifecycle of a tender:
1.  **Initialization**: Sets up a new tender process.
2.  **Bidding**: Allows participants (construction companies, vendors, etc.) to submit sealed bids. The bid amount is stored in a private state, visible only to the bidder and the contract logic.
3.  **Closing**: The tender is closed, preventing further submissions.
4.  **Selection**: A winner is selected (currently manual selection for demonstration purposes).

## Features

-   **Confidential Bidding**: Bid amounts are stored in private state using Midnight's `ledger private` storage, ensuring true confidentiality.
-   **Public State Tracking**: The status of the tender (Open/Closed) and the final winner are publicly verifiable on the ledger.
-   **Regulated Workflow**:
    -   Bids can only be submitted when the tender is open.
    -   The winner can only be selected after the tender is closed.
-   **Zero-Knowledge Proofs**: Utilizes ZK proofs to validate state transitions without exposing private data.

## Deployed Smart Contract

**Contract Address**: *TBD*

> Note: The contract address will be updated once the contract is deployed to the Midnight Testnet.
