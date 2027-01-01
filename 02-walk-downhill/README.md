# Walk downhill, like an AI

The code from the [Got You Techie](https://www.youtube.com/@gotyoutechie) video "How AI Learns: Blindfolded on a Mountain".
Twelve lines of code feel the slope and walk downhill. First they find the price of a taxi. Then you draw your own mountain, and drop somebody on top, with a blindfold on.

You don't need a fast computer, a graphics card or any paid tool.

## What is in here

| File | What it does |
| --- | --- |
| `downhill.py` | The twelve lines: feel the slope, take a step, do it again |
| `taxi.py` | Finds the price of a taxi from three bills |
| `app.py` | A small web server for the drawing page |
| `index.html`, `static/` | The drawing page |
| `requirements.txt` | The two helpers we use: NumPy and Flask |

## Set it up

### 1. Install Python

Get it from https://www.python.org/downloads/ (version 3.10 or newer).
On Windows, tick **Add python.exe to PATH** in the installer.

### 2. Download the code and open a terminal in this folder

Go to https://github.com/gotyoutechie/neural-network-from-scratch, press the green **Code** button and choose **Download ZIP**. Unzip it, and open the folder `02-walk-downhill`.

- **Windows:** open the folder, click the address bar, type `powershell` and press Enter.
- **Mac:** right-click the folder and choose **New Terminal at Folder**.
- **Linux:** right-click inside the folder and choose **Open in Terminal**.

### 3. Install the two helpers

Windows:

```
python -m pip install -r requirements.txt
```

Mac and Linux:

```
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

### 4. Find the price of the taxi

```
python taxi.py
```

You should see this:

```
Knob 5.00, wrong by 1867
Knob 8.73, wrong by 733
Knob 11.07, wrong by 288
Knob 12.54, wrong by 113
10 km costs 150
Big steps: -4688659
```

### 5. Draw a mountain

```
python app.py
```

Open http://127.0.0.1:5000 in your browser. Draw a mountain with the mouse, then click above it to drop the hiker.
The slider changes the size of the steps.
To stop the page, go back to the terminal and press Ctrl + C.

## Things to try

- Draw two valleys, a small one and a deep one. Does the hiker find the deep one?
- Now make the steps bigger. What happens?
- In `taxi.py`, change the three bills. Does it find the new price?
- In `taxi.py`, change `0.01` to `0.03`, then to `0.05`. Which one gets there faster?
- In `downhill.py`, change `range(50)` to `range(10)`. Is that enough to get home?

## If something goes wrong

- **"python" is not found:** close the terminal and open it again. On Windows, run the Python installer once more and tick **Add python.exe to PATH**. On a Mac, use `python3`.
- **No module named "downhill":** the terminal is not in this folder. Do step 2 again.
- **Port 5000 is already used** (common on a Mac): in the last line of `app.py`, change 5000 to 5050. Then open http://127.0.0.1:5050.
