from downhill import walk

bills = [(2, 30), (4, 60), (6, 90)]


def wrong(knob):
    total = 0
    for km, price in bills:
        guess = km * knob
        total += (guess - price) ** 2
    return total / 3


path = walk(wrong, 5, 0.01)
for knob in path[:4]:
    print(f"Knob {knob:.2f}, wrong by {wrong(knob):.0f}")
print("10 km costs", round(path[-1] * 10))

crazy = walk(wrong, 5, 0.06)
print("Big steps:", round(crazy[-1] * 10))
