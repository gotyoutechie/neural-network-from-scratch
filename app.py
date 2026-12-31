import numpy as np
from flask import Flask, request, send_file
from network import think, w1, w2, w3

brain = np.load("brain.npz")
w1[:], w2[:], w3[:] = brain["w1"], brain["w2"], brain["w3"]

app = Flask(__name__)


@app.get("/")
def page():
    return send_file("index.html")


@app.post("/guess")
def guess():
    x = np.array(request.json).reshape(1, 784)
    return think(x)[-1][0].tolist()


app.run(port=5000)
