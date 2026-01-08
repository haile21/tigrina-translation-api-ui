 // src/App.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { Tabs, TabList, TabPanel, Tab } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import './App.css';

const API_URL = 'https://tigrigna-translation-api.onrender.com';
const API_KEY = 'test-key-123'; // Change to premium later

function App() {
  const [text, setText] = useState('');
  const [sourceLang, setSourceLang] = useState('tir');
  const [targetLang, setTargetLang] = useState('eng');
  const [translated, setTranslated] = useState('');
  const [loading, setLoading] = useState(false);
  const [news, setNews] = useState<any[]>([]);
  const [newsQuery, setNewsQuery] = useState('');
  const [newsLoading, setNewsLoading] = useState(false);

  const translate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setTranslated('');
    try {
      const res = await axios.post(
        `${API_URL}/translate`,
        { text, source_lang: sourceLang, target_lang: targetLang },
        { headers: { 'X-API-Key': API_KEY } }
      );
      setTranslated(res.data.translated_text);
    } catch (err: any) {
      setTranslated('Error: ' + (err.response?.data?.detail || err.message));
    }
    setLoading(false);
  };

  const fetchNews = async () => {
    setNewsLoading(true);
    setNews([]);
    try {
      const res = await axios.get(`${API_URL}/news`, {
        params: { query: newsQuery || undefined, limit: 10 },
        headers: { 'X-API-Key': API_KEY }
      });
      setNews(res.data);
    } catch (err: any) {
      setNews([{ title: 'Error fetching news', summary: err.response?.data?.detail || err.message }]);
    }
    setNewsLoading(false);
  };

  return (
    <div className="app">
      <header>
        <h1>ትግርኛ Translation & News Demo</h1>
        <p>Powered by your API • Try it live!</p>
      </header>

      <Tabs>
        <TabList>
          <Tab>Translation</Tab>
          <Tab>News</Tab>
        </TabList>

        <TabPanel>
          <div className="section">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text in Tigrigna, Amharic, or English..."
              rows={6}
            />

            <div className="controls">
              <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)}>
                <option value="tir">Tigrigna (ትግርኛ)</option>
                <option value="amh">Amharic (አማርኛ)</option>
                <option value="eng">English</option>
              </select>

              <span>↔</span>

              <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
                <option value="eng">English</option>
                <option value="tir">Tigrigna (ትግርኛ)</option>
                <option value="amh">Amharic (አማርኛ)</option>
              </select>

              <button onClick={translate} disabled={loading}>
                {loading ? 'Translating...' : 'Translate'}
              </button>
            </div>

            {translated && (
              <div className="result">
                <h3>Translation:</h3>
                <p>{translated}</p>
              </div>
            )}
          </div>
        </TabPanel>

        <TabPanel>
          <div className="section">
            <div className="news-search">
              <input
                type="text"
                value={newsQuery}
                onChange={(e) => setNewsQuery(e.target.value)}
                placeholder="Search news (e.g., ፖለቲካ, ስፖርት)"
                onKeyPress={(e) => e.key === 'Enter' && fetchNews()}
              />
              <button onClick={fetchNews} disabled={newsLoading}>
                {newsLoading ? 'Loading...' : 'Get News'}
              </button>
            </div>

            <div className="news-list">
              {news.length === 0 && !newsLoading && <p>No news yet — click "Get News"</p>}
              {news.map((item, i) => (
                <div key={i} className="news-item">
                  <h3>
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  </h3>
                  {item.date && <small>{item.date}</small>}
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </TabPanel>
      </Tabs>

      <footer>
        <p>
          API by <strong>Haille</strong> •{' '}
          <a href="https://github.com/haile21/tigrigna-nlp" target="_blank" rel="noopener">
            GitHub
          </a>{' '}
          •{' '}
          <a href="https://tigrigna-translation-api.onrender.com/docs" target="_blank" rel="noopener">
            API Docs
          </a>
        </p>
        <p>Made with ❤️ for Eritrea, Tigray, and the Tigrigna-speaking world</p>
      </footer>
    </div>
  );
}

export default App;