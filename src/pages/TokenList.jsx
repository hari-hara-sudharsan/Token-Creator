import React, { useEffect, useState } from "react";
import TokenCard from "../components/TokenCard";
import { INDEXER_URL } from "../config";

export default function TokenList() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchTokens() {
    setLoading(true);
    try {
      const res = await fetch(`${INDEXER_URL}/tokens`);
      const data = await res.json();
      // indexer might return object map or array
      const list = Array.isArray(data) ? data : (Array.isArray(data.tokens) ? data.tokens : Object.values(data || {}));
      setTokens(list.reverse ? list.reverse() : list);
    } catch (err) {
      console.error("Failed to fetch tokens", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTokens();
    const t = setInterval(fetchTokens, 5000); // refresh
    return () => clearInterval(t);
  }, []);

  return (
    <div className="token-list">
      <header className="page-header">
        <h1>Latest Launches</h1>
        <p className="muted">Live — shows trust score, liquidity, and lock status.</p>
      </header>

      {loading && <div className="loader">Loading launches…</div>}

      <div className="grid">
        {tokens && tokens.length ? tokens.map((t) => (
          <TokenCard key={t.tokenAddress || t.address} token={t} />
        )) : !loading && <div className="empty">No tokens yet.</div>}
      </div>
    </div>
  );
}