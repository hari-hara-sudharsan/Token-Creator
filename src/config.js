// src/config.js
// export const INDEXER_URL = import.meta.env.VITE_INDEXER_URL || "http://localhost:4000";
// export const LAUNCHPAD_ADDRESS = import.meta.env.VITE_LAUNCHPAD_ADDRESS || "";
// export const QIE_EXPLORER = import.meta.env.VITE_QIE_EXPLORER || "https://testnet.qie.digital";
// export const IPFS_GATEWAY = (cid) => (cid ? `https://ipfs.io/ipfs/${cid}` : null);
// export const IPFS_DEFAULT = "https://ipfs.io/ipfs/";

//export const API_URL = "http://localhost:4000";

// frontend/src/config.js
export const INDEXER_URL = import.meta.env.VITE_INDEXER_URL || "http://localhost:4000";
export const DEMO_MODE = (import.meta.env.VITE_DEMO_MODE === "true");
export const IPFS_GATEWAY = (cid) => (cid ? `https://ipfs.io/ipfs/${cid}` : null);
