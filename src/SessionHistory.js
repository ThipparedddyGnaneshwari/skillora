import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

const SessionHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      // 1. Fetching from your 'agent_sessions' table
      const { data, error } = await supabase
        .from('agent_sessions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      if (error) throw error;
      setHistory(data);
    } catch (error) {
      console.error('Error fetching history:', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading Agent Memories...</p>;

  return (
    <div className="session-history-card" style={{ padding: '20px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3 style={{ margin: 0 }}>Recent Agent Activity</h3>
        <button onClick={fetchHistory} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '12px' }}>Refresh ↻</button>
      </div>

      {history.length === 0 ? (
        <p>No activity recorded yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {history.map((item) => (
            <li key={item.id} style={{ 
              padding: '12px 0', 
              borderBottom: '1px solid #f1f5f9',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <div>
                <p style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>{item.task_input}</p>
                <small style={{ color: '#64748b' }}>{new Date(item.created_at).toLocaleString()}</small>
              </div>
              <span style={{ 
                fontSize: '11px', 
                padding: '4px 8px', 
                borderRadius: '12px', 
                background: '#dcfce7', 
                color: '#166534',
                height: 'fit-content'
              }}>
                {item.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SessionHistory;