import { useState } from "react";
import server from "./server";
import { getAddressFromPrivateKey } from "./utils/crypto";

function Wallet({
  privateKey,
  setPrivateKey,
  balance,
  setBalance,
  address,
  setAddress,
}) {
  async function onPrivateKeyChange(evt) {
    const newPrivateKey = evt.target.value;
    setPrivateKey(newPrivateKey);

    if (newPrivateKey) {
      try {
        // Derive address from private key
        const derivedAddress = getAddressFromPrivateKey(newPrivateKey);
        console.log("Derived address:", derivedAddress);
        setAddress(derivedAddress);

        // Get balance for this address
        const response = await server.get(`balance/${derivedAddress}`);
        console.log("Balance response:", response.data);
        setBalance(response.data.balance);
      } catch (error) {
        console.error("Invalid private key or network error:", error);
        setAddress("");
        setBalance(0);
      }
    } else {
      setAddress("");
      setBalance(0);
    }
  }

  return (
    <div className="container wallet">
      <h1>Your Wallet</h1>

      <label>
        Private Key
        <input
          placeholder="Enter your private key"
          value={privateKey}
          onChange={onPrivateKeyChange}
          type="password"
        />
      </label>

      {address && <div className="address">Address: {address}</div>}

      <div className="balance">Balance: {balance}</div>
    </div>
  );
}

export default Wallet;
