import numpy as np
from flask import Flask, request, send_file
from downhill import walk

app = Flask(__name__)


@app.get("/")
def page():
    return send_file("index.html")


@app.post("/walk")
def hike():
    mountain = request.json["mountain"]

    def height(place):
        return np.interp(place, range(900), mountain)

    return walk(height, request.json["place"],
                request.json["step"])


app.run(port=5000)
