import Circularray from 'circularray'
import $ from '../../helpers'

export const run = (input: string[], part2 = false) => {
  const dial = new Circularray($.range(100, 0)).rotate(50)

  return input.reduce((counter, line) => {
    const [direction] = line
    // Note: in a more generic solution, we may want to modulo the offset by the size of our dial 
    // here in order to avoid unnecessary rotations. In this case, the numbers are capped between
    // 1 and 100 anyway, so it is not needed.
    let [offset] = $.numbers(line)

    // For part 1, we can just use the `rotate` method.
    // if (direction === 'L') dial.rotate(offset)
    // else dial.rotate(offset * -1)

    // For part 2, because we need to check the pointer value at every single position, we need to
    // perform the rotation manually. This is basically what Circularray does under the hood.
    // See: https://github.com/KittyGiraudel/circularray/blob/e502a8791c87ebd74eb7dd15192101fcbaea8962/index.js#L112
    while (offset--) {
      dial.pointer = direction === 'R' ? dial.pointer.next : dial.pointer.prev
      if (part2 && dial.pointer.value === 0) counter++
    }

    if (!part2 && dial.pointer.value === 0) counter++

    return counter
  }, 0)
}
