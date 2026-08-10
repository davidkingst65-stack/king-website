body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    margin: 0;
    padding: 0;
    background-color: #fcf9f5;
    color: #333;
}

header {
    background-color: #0b1d3a;
    color: #ffffff;
    text-align: center;
    padding: 30px 10px;
}

header h1 {
    margin: 0;
    font-size: 2.5rem;
    letter-spacing: 2px;
}

header p {
    margin: 5px 0 0 0;
    color: #d4af37;
}

.cart-counter {
    background-color: #d4af37;
    color: #0b1d3a;
    font-weight: bold;
    text-align: right;
    padding: 10px 20px;
    font-size: 1.1rem;
}

.gallery {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 20px;
    gap: 20px;
}

.card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    width: 280px;
    padding: 15px;
    text-align: center;
    border: 1px solid #eadecc;
}

/* Simulated Adire Textures using CSS Gradients */
.fabric-placeholder {
    height: 200px;
    border-radius: 8px;
    margin-bottom: 15px;
}

.blue-indigo {
    background: repeating-linear-gradient(45deg, #0f2b5c, #0f2b5c 10px, #1d428a 10px, #1d428a 20px);
}

.purple-spiral {
    background: radial-gradient(circle, #4a154b, #2b082c, #0f2b5c);
}

.multi-pattern {
    background: linear-gradient(135deg, #0f2b5c 25%, transparent 25%) -50px 0,
                linear-gradient(225deg, #0f2b5c 25%, transparent 25%) -50px 0,
                linear-gradient(45deg, #d4af37 25%, transparent 25%),
                linear-gradient(315deg, #d4af37 25%, #2b082c 25%);
    background-size: 40px 40px;
}

.tag {
    font-size: 0.9rem;
    color: #777;
    font-style: italic;
    margin: 5px 0;
}

.price {
    font-size: 1.3rem;
    font-weight: bold;
    color: #0b1d3a;
    margin: 10px 0;
}

button {
    background-color: #0b1d3a;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-weight: bold;
    width: 100%;
    transition: 0.2s;
}

button:hover {
    background-color: #d4af37;
    color: #0b1d3a;
}
