def slope(height, place):
    here = height(place)
    nearby = height(place + 0.001)
    return (nearby - here) / 0.001


def walk(height, place, step):
    path = [place]
    for i in range(50):
        place = place - step * slope(height, place)
        path.append(place)
    return path
