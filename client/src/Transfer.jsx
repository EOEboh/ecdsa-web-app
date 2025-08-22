import { useState } from "react";
import server from "./server";
import { signMessage } from "./utils/crypto";

function Transfer({ privateKey, setBalance }) {
  const [sendAmount, setSendAmount] = useState("");
  const [recipient, setRecipient] = useState("");

  const setValue = (setter) => (evt) => setter(evt.target.value);

  async function transfer(evt) {
    evt.preventDefault();

    if (!privateKey) {
      alert("Please enter your private key first!");
      return;
    }

    try {
      // Create a unique message for this transaction
      const nonce = Date.now(); // Simple nonce to prevent replay attacks
      const message = JSON.stringify({
        amount: parseInt(sendAmount),
        recipient,
        nonce,
      });

      // Sign the message
      const { signature, messageHash } = await signMessage(message, privateKey);

      // Send signature and transaction details to server
      const {
        data: { balance },
      } = await server.post(`send`, {
        message,
        signature,
        messageHash,
        amount: parseInt(sendAmount),
        recipient,
        nonce,
      });

      setBalance(balance);
    } catch (ex) {
      alert(ex.response?.data?.message || "Transaction failed!");
    }
  }

  return (
    <form className="container transfer" onSubmit={transfer}>
      <h1>Send Transaction</h1>

      <label>
        Send Amount
        <input
          placeholder="1, 2, 3..."
          value={sendAmount}
          onChange={setValue(setSendAmount)}
        />
      </label>

      <label>
        Recipient
        <input
          placeholder="Type an address, for example: 0x2"
          value={recipient}
          onChange={setValue(setRecipient)}
        />
      </label>

      <input type="submit" className="button" value="Transfer" />
    </form>
  );
}

export default Transfer;
