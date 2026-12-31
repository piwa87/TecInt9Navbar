import React from 'react'
import { createRoot } from 'react-dom/client'
import Parse from "parse"
import App from './App'
import './index.css'

Parse.initialize("mDBjX2yw6jZOqBzaD7dtM8AtxbUdLcJFqUY9XBxL", "2P3cwrXiKTTZLxzNze2gAkxZ5ya5LPhFK01Lc2EM");

Parse.serverURL = "https://parseapi.back4app.com/";

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
