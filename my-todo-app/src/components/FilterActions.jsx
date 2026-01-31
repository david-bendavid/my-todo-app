function FilterActions({ currentFilter, setFilter, activeCount, onClearCompleted, hasCompleted }) {
  const filters = [
    { id: 'all', label: 'הכל' },
    { id: 'active', label: 'פעילות' },
    { id: 'completed', label: 'הושלמו' }
  ];

  return (
    <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontWeight: 'bold' }}>משימות לביצוע: {activeCount}</span>
        
        {/* זה ה"שומר": הכפתור ירונדר רק אם hasCompleted הוא true */}
        {hasCompleted && (
          <button 
            onClick={onClearCompleted}
            style={{ 
              fontSize: '12px', 
              color: '#dc3545', 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            ניקוי משימות שהושלמו
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              backgroundColor: currentFilter === f.id ? '#007bff' : '#fff',
              color: currentFilter === f.id ? '#fff' : '#000',
              border: '1px solid #007bff',
              borderRadius: '4px'
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterActions;