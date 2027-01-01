# Build a neural network from an empty file

The code from the [Got You Techie](https://www.youtube.com/@gotyoutechie) video "Neural Networks Explained Simply, Then We Build One From Scratch".
You train a small neural network on your own computer. Then you draw a number on a web page, and it tells you what it sees.

You don't need a fast computer, a graphics card or any paid tool.

The code of the video "How AI Learns: Blindfolded on a Mountain" is in its own folder, with its own guide: [`02-walk-downhill`](02-walk-downhill).

## What is in here

| File | What it does |
| --- | --- |
| `network.py` | The network: 12,960 knobs, and how it thinks |
| `train.py` | Trains it: guess, check, blame, turn |
| `app.py` | A small web server for the drawing page |
| `index.html`, `static/style.css` | The drawing page |
| `mnist.npz` | The training pictures: 70,000 handwritten numbers |
| `requirements.txt` | The two helpers we use: NumPy and Flask |

## Set it up

### 1. Install Python

Get it from https://www.python.org/downloads/ (version 3.10 or newer).
On Windows, tick **Add python.exe to PATH** in the installer.

### 2. Download this folder and open a terminal in it

On this page, press the green **Code** button and choose **Download ZIP**. Unzip it, and open the folder that has `train.py` in it.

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

### 4. Train the network

```
python train.py
```

You should see this:

```
Knobs: 12960
Before training: 10% right
Lesson 1: 92% right
Lesson 2: 94% right
Lesson 3: 94% right
```

It also saves a new file, `brain.npz`. That is your trained network.

### 5. Draw something

```
python app.py
```

Open http://127.0.0.1:5000 in your browser and draw a number with the mouse.
To stop the page, go back to the terminal and press Ctrl + C.

## Things to try

- Draw a smiley face. How sure is it?
- Draw a tiny number in a corner. Does it still work? Why not?
- In `network.py`, change the two hidden layers from 16 to 32 neurons. Change every 16 that belongs to them, then train again. Is it better?
- In `train.py`, change `range(1, 4)` to `range(1, 11)` for ten lessons.

## If something goes wrong

- **"python" is not found:** close the terminal and open it again. On Windows, run the Python installer once more and tick **Add python.exe to PATH**. On a Mac, use `python3`.
- **No file "brain.npz":** run `python train.py` first.
- **No file "mnist.npz":** the terminal is not in this folder. Do step 2 again.
- **Port 5000 is already used** (common on a Mac): in the last line of `app.py`, change 5000 to 5050. Then open http://127.0.0.1:5050.

## Where the training pictures come from

The pictures are the MNIST database of handwritten digits, by Yann LeCun, Corinna Cortes and Christopher J.C. Burges.
It is shared under the Creative Commons Attribution-Share Alike 3.0 licence: https://creativecommons.org/licenses/by-sa/3.0/

`mnist.npz` holds the same pictures in one file, ready for NumPy. You can also get them here:

- About the data: https://keras.io/api/datasets/mnist/
- The file: https://storage.googleapis.com/tensorflow/tf-keras-datasets/mnist.npz
