import numpy as np
from network import think, w1, w2, w3

digits = np.load("mnist.npz")
pictures = digits["x_train"].reshape(-1, 784) / 255
answers = digits["y_train"]
new_pictures = digits["x_test"].reshape(-1, 784) / 255
new_answers = digits["y_test"]


def exam():
    guesses = think(new_pictures)[-1].argmax(axis=1)
    return f"{(guesses == new_answers).mean():.0%} right"


print("Knobs:", w1.size + w2.size + w3.size)
print("Before training:", exam())

for lesson in range(1, 4):
    for i in range(0, 60000, 32):
        x = pictures[i:i + 32]
        layer1, layer2, guess = think(x)

        wrong = guess - np.eye(10)[answers[i:i + 32]]
        blame2 = (wrong @ w3.T) * (layer2 > 0)
        blame1 = (blame2 @ w2.T) * (layer1 > 0)

        w3 -= 0.003 * layer2.T @ wrong
        w2 -= 0.003 * layer1.T @ blame2
        w1 -= 0.003 * x.T @ blame1

    print(f"Lesson {lesson}:", exam())

np.savez("brain.npz", w1=w1, w2=w2, w3=w3)
