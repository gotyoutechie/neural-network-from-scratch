import numpy as np

np.random.seed(42)

# The knobs, all in random positions
w1 = np.random.randn(784, 16) * 0.05
w2 = np.random.randn(16, 16) * 0.3
w3 = np.random.randn(16, 10) * 0.3


def think(x):
    layer1 = np.maximum(0, x @ w1)
    layer2 = np.maximum(0, layer1 @ w2)
    scores = np.exp(layer2 @ w3)
    chances = scores / scores.sum(axis=1, keepdims=True)
    return layer1, layer2, chances
