import * as secp from "ethereum-cryptography/secp256k1";
import { toHex } from "ethereum-cryptography/utils";
import { keccak256 } from "ethereum-cryptography/keccak";
import { utf8ToBytes } from "ethereum-cryptography/utils";

export function getEthereumAddress(publicKey) {
  // Remove the first byte (0x04 prefix) from the public key
  const publicKeyBytes = publicKey.slice(1);

  // Hash the public key with keccak256
  const hash = keccak256(publicKeyBytes);

  // Take the last 20 bytes and add 0x prefix
  const address = "0x" + toHex(hash.slice(-20));

  return address;
}

export function getAddressFromPrivateKey(privateKey) {
  const publicKey = secp.getPublicKey(privateKey);
  return getEthereumAddress(publicKey);
}

export async function signMessage(message, privateKey) {
  // Create a hash of the message
  const messageBytes = utf8ToBytes(message);
  const messageHash = keccak256(messageBytes);

  // Sign the hash
  const signature = await secp.sign(messageHash, privateKey);

  return {
    signature: toHex(signature),
    messageHash: toHex(messageHash),
  };
}
