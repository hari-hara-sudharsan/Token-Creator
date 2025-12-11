// import { INDEXER_URL } from "../config";

// export async function launchFairToken(data) {
//   // generate fake token address
//   const fakeAddress = "0xSIM" + Math.random().toString(16).slice(2, 10);

//   const payload = {
//     tokenAddress: fakeAddress,
//     owner: data.owner || "0xSIMOWNER",
//     totalSupply: data.totalSupply,
//     liquidityQIE: data.liquidityQIE,
//     lockMonths: data.lockMonths,
//     unlockTime: Math.floor(Date.now() / 1000) + data.lockMonths * 30 * 86400,
//     trustScore: 2,
//     imageCid: data.imageCid || ""
//   };

//   const res = await fetch(`${INDEXER_URL}/tokens`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });

//   if (!res.ok) throw new Error("Launch failed");

//   return { ok: true, tokenAddress: fakeAddress };
// }


// frontend/src/services/launchService.jsx
// frontend/src/services/launchService.jsx
import { INDEXER_URL } from "../config";

export async function simulateLaunch(name, symbol, totalSupply, realAsset = false, imageCid = "") {
  let owner = "0xSIMOWNER";

  try {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      owner = accounts[0] || owner;
    }
  } catch (e) {
    console.warn("Wallet not connected, using SIMOWNER");
  }

  const payload = {
    name,
    symbol,
    totalSupply: Number(totalSupply) || 1000000,
    owner,
    imageCid,
    realAsset,
    lockMonths: 6,
    liquidityQIE: 0.1
  };

  const res = await fetch(`${INDEXER_URL}/sim-launch`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Simulation launch failed");

  return await res.json();
}
