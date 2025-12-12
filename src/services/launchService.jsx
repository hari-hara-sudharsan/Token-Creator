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
// frontend/src/services/launchService.jsx
// launchService.jsx
// launchService.jsx
// launchService.jsx
// launchService - handles real indexer POST and simulation fallback
// launchService.jsx - tries on-chain -> indexer POST -> simulate
import { INDEXER_URL, LAUNCHPAD_ADDRESS } from "../config";
import LAUNCHPAD_ABI from "../abi/LaunchPadABI.json"; // ensure this exists in frontend/src/abi
import { ethers } from "ethers";

/**
 * 1) If wallet available: call contract.emitTestLaunch(token, supply, liquidity, unlockTime)
 * 2) POST to indexer /tokens
 * 3) fallback simulation response if needed
 */

async function postToIndexer(payload) {
  const res = await fetch(`${INDEXER_URL}/tokens`, {
    method: "POST",
    headers: { "Content-Type":"application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text().catch(()=>"");
    throw new Error("Indexer error: " + text);
  }
  return res.json();
}

export async function launchFairToken(payload) {
  // Ensure tokenAddress present
  if (!payload.tokenAddress) payload.tokenAddress = "0xSIM" + Math.random().toString(16).slice(2,10);

  // Default unlockTime
  if (!payload.unlockTime) {
    payload.unlockTime = Math.floor(Date.now()/1000) + (payload.lockMonths || 6) * 30 * 86400;
  }

  // try on-chain first (if wallet present)
  try {
    if (window.ethereum?.request && LAUNCHPAD_ADDRESS && LAUNCHPAD_ABI) {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(LAUNCHPAD_ADDRESS, LAUNCHPAD_ABI, signer);

      // user approval: call emitTestLaunch for demo (requires gas)
      const tx = await contract.emitTestLaunch(
        payload.tokenAddress,
        BigInt(payload.totalSupply || 0),
        BigInt(payload.liquidityQIE || 0),
        BigInt(payload.unlockTime || 0)
      );
      await tx.wait(1); // wait one confirmation

      // after tx confirmed, we now POST to indexer
      try {
        return await postToIndexer(payload);
      } catch (e) {
        // indexer failed — but on-chain happened, return on-chain info
        return { ok: true, onchain: true, tokenAddress: payload.tokenAddress };
      }
    }
  } catch (err) {
    console.warn("On-chain call failed or user rejected:", err?.message || err);
    // fall back to indexer POST
  }

  // try indexer
  try {
    return await postToIndexer(payload);
  } catch (err) {
    console.warn("Indexer POST failed:", err?.message || err);
    // fallback to simulate
    return { ok: true, address: payload.tokenAddress, token: payload };
  }
}

/**
 * simulateLaunch kept for legacy UI that calls simulateLaunch
 */
export async function simulateLaunch(name, symbol, totalSupply=1000000, realAsset=false) {
  const addr = "0xSIM" + Math.random().toString(16).slice(2,10);
  const owner = (window.ethereum?.request && (await window.ethereum.request({ method: "eth_accounts" }))?.[0]) || "0xSIMOWNER";

  const payload = {
    tokenAddress: addr,
    owner,
    name, symbol,
    totalSupply: Number(totalSupply) || 1000000,
    liquidityQIE: 100,
    lockMonths: realAsset ? 12 : 6,
    unlockTime: Math.floor(Date.now()/1000) + (realAsset ? 12 : 6) * 30 * 86400,
    trustScore: 2,
    imageCid: ""
  };
  try {
    const r = await postToIndexer(payload);
    if (r.ok) return { ok: true, tokenAddress: addr };
  } catch {}
  return { ok: true, address: addr, token: payload };
}