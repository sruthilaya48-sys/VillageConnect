
import React, { useState } from 'react';

const villages = ['Village A', 'Village B', 'Village C'];

export default function App() {
  const [role, setRole] = useState('people');
  const [village, setVillage] = useState('Village A');
  const [user, setUser] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [language, setLanguage] = useState('English');
  const [page, setPage] = useState('Dashboard');
  const [problems, setProblems] = useState([]);

  const tamil = language === 'Tamil';

  const words = {
    welcome: tamil ? 'வில்லேஜ் கனெக்ட்' : 'VillageConnect',
    subtitle: tamil ? 'கிராம பிரச்சினை மேலாண்மை அமைப்பு' : 'Village Problem Monitoring System',
    login: tamil ? 'உள்நுழைய' : 'Login',
    dashboard: tamil ? 'முகப்பு பலகை' : 'Dashboard',
    report: tamil ? 'பிரச்சினையை பதிவு செய்க' : 'Report Problem',
    problems: tamil ? 'பிரச்சினைகள்' : 'Problems',
    village: tamil ? 'கிராமம்' : 'Village',
    name: tamil ? 'பயனர் பெயர்' : 'User ID',
    title: tamil ? 'பிரச்சினையின் தலைப்பு' : 'Problem Title',
    description: tamil ? 'விளக்கம்' : 'Description',
    category: tamil ? 'வகை' : 'Category',
    submit: tamil ? 'சமர்ப்பிக்க' : 'Submit Report',
    logout: tamil ? 'வெளியேறு' : 'Logout',
    pending: tamil ? 'நிலுவையில்' : 'Pending',
    resolved: tamil ? 'தீர்க்கப்பட்டது' : 'Resolved',
    total: tamil ? 'மொத்த பிரச்சினைகள்' : 'Total Problems'
  };

  function login() {
    if (!user.trim()) {
      alert('Please enter your User ID');
      return;
    }
    setLoggedIn(true);
    setPage('Dashboard');
  }

  function submitProblem(e) {
    e.preventDefault();
    const form = e.target;
    const newProblem = {
      id: Date.now(),
      village,
      title: form.title.value,
      description: form.description.value,
      category: form.category.value,
      status: 'Pending',
      date: new Date().toLocaleString()
    };
    setProblems(old => [...old, newProblem]);
    form.reset();
    setPage('Problems');
    alert('Problem submitted successfully!');
  }

  const visibleProblems = role === 'main'
    ? problems
    : problems.filter(p => p.village === village);

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>🌿 {words.welcome}</h1>
          <p>{words.subtitle}</p>

          <div className="language">
            <button onClick={() => setLanguage('English')}>English</button>
            <button onClick={() => setLanguage('Tamil')}>தமிழ்</button>
          </div>

          <h2>{words.login}</h2>

          <label>Select Login Type</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="people">Village People</option>
            <option value="admin">Village Administrator</option>
            <option value="main">Main Block Administration</option>
          </select>

          {role !== 'main' && (
            <>
              <label>{words.village}</label>
              <select value={village} onChange={e => setVillage(e.target.value)}>
                {villages.map(v => <option key={v}>{v}</option>)}
              </select>
            </>
          )}

          <label>{words.name}</label>
          <input
            value={user}
            onChange={e => setUser(e.target.value)}
            placeholder="Enter your User ID"
          />

          <button className="primary-btn" onClick={login}>
            {words.login} →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <h2>🌿 VillageConnect</h2>
        <div>
          <button onClick={() => setLanguage(tamil ? 'English' : 'Tamil')}>
            {tamil ? 'English' : 'தமிழ்'}
          </button>
          <button onClick={() => {
            setLoggedIn(false);
            setUser('');
          }}>{words.logout}</button>
        </div>
      </header>

      <div className="layout">
        <aside>
          <h3>{role === 'main' ? 'Main Block' : village}</h3>
          {['Dashboard', 'Report Problem', 'Problems'].map(item => (
            <button
              className={page === item ? 'active' : ''}
              key={item}
              onClick={() => setPage(item)}
            >
              {item === 'Dashboard' ? words.dashboard :
               item === 'Report Problem' ? words.report : words.problems}
            </button>
          ))}
        </aside>

        <main>
          {page === 'Dashboard' && (
            <>
              <h1>{words.dashboard}</h1>
              <p>Welcome, {user} | {role === 'main' ? 'Main Block' : village}</p>

              <div className="stats">
                <div className="stat green">
                  <h3>{words.total}</h3>
                  <h1>{visibleProblems.length}</h1>
                </div>
                <div className="stat orange">
                  <h3>{words.pending}</h3>
                  <h1>{visibleProblems.filter(p => p.status === 'Pending').length}</h1>
                </div>
                <div className="stat blue">
                  <h3>{words.resolved}</h3>
                  <h1>{visibleProblems.filter(p => p.status === 'Resolved').length}</h1>
                </div>
              </div>

              <h2>Village Problem Categories</h2>
              <div className="categories">
                <div>🌾 Agriculture</div>
                <div>🌱 Green</div>
                <div>🏘️ Other</div>
              </div>
            </>
          )}

          {page === 'Report Problem' && (
            <>
              <h1>{words.report}</h1>
              <form onSubmit={submitProblem} className="report-form">
                <label>{words.title}</label>
                <input name="title" required placeholder="Enter problem title" />

                <label>{words.description}</label>
                <textarea name="description" required placeholder="Describe the problem" />

                <label>{words.category}</label>
                <select name="category">
                  <option>Agriculture</option>
                  <option>Green</option>
                  <option>Other</option>
                </select>

                <label>Priority</label>
                <select name="priority">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>

                <button className="primary-btn">{words.submit}</button>
              </form>
            </>
          )}

          {page === 'Problems' && (
            <>
              <h1>{words.problems}</h1>
              {visibleProblems.length === 0 ? (
                <p>No problems reported yet.</p>
              ) : visibleProblems.map(p => (
                <div className="problem-card" key={p.id}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <p>Village: {p.village}</p>
                  <p>Category: {p.category}</p>
                  <p>Status: {p.status}</p>
                  <small>{p.date}</small>
                  {role === 'main' && (
                    <button onClick={() => {
                      setProblems(old => old.map(item =>
                        item.id === p.id
                          ? {...item, status: 'Resolved'}
                          : item
                      ));
                    }}>Mark Resolved</button>
                  )}
                </div>
              ))}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
