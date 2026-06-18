body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #74b9ff, #0984e3);
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    color: #2d3436;
}

.quiz-container {
    background-color: white;
    border-radius: 15px;
    padding: 30px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
    width: 90%;
    max-width: 500px;
    text-align: center;
}

h1 { color: #0984e3; margin-bottom: 20px; }

button {
    background-color: #0984e3;
    color: white;
    border: none;
    padding: 12px 20px;
    font-size: 16px;
    border-radius: 8px;
    cursor: pointer;
    width: 100%;
    margin: 8px 0;
    transition: 0.2s;
}

button:hover { background-color: #74b9ff; }

.btn-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
    margin-top: 20px;
}

.hidden { display: none; }

#question {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 20px;
}

#progress {
    margin-top: 15px;
    font-size: 14px;
    color: #636e72;
}