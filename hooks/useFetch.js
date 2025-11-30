import { useEffect, useState } from 'react';
export default function useFetch(url) {
    const [data, setData] = useState(null); const [loading, setLoading] = useState(true);
    useEffect(() => { if (!url) return; setLoading(true); fetch(url).then(r => r.json()).then(d => { setData(d); setLoading(false) }).catch(() => setLoading(false)); }, [url]);
    return { data, loading };
}
