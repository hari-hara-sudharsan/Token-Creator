// frontend/src/pages/TokenList.jsx
import { useEffect, useState } from "react";
import TokenCard from "../components/TokenCard";
import { getAllTokens } from "../services/indexerApi";

export default function TokenList() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const items = await getAllTokens();
        if (mounted) setTokens(items);
      } catch(e) {
        console.error(e);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return ()=> mounted = false;
  },[]);

  if (loading) return <div className="p-6">Loading tokens...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-6">
      {tokens.map(t => <TokenCard token={t} key={t.tokenAddress} />)}
    </div>
  );
}

