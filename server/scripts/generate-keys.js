const secp = require("ethereum-cryptography/secp256k1");
const { toHex } = require("ethereum-cryptography/utils");
const { keccak256 } = require("ethereum-cryptography/keccak");

function getEthereumAddress(publicKey) {
  const publicKeyBytes = publicKey.slice(1);

  const hash = keccak256(publicKeyBytes);

  const address = "0x" + toHex(hash.slice(-20));

  return address;
}

for (let i = 1; i <= 3; i++) {
  const privateKey = secp.utils.randomPrivateKey();
  const publicKey = secp.getPublicKey(privateKey);
  const address = getEthereumAddress(publicKey);

  console.log(`Account ${i}:`);
  console.log("Private key:", toHex(privateKey));
  console.log("Public key:", toHex(publicKey));
  console.log("Ethereum Address:", address);
}
