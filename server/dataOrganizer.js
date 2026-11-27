export function dataOrganizer(boards, shapes) {
  const organizedBoards = [];

  // Loop through every board
  for (let i = 0; i < boards.length; i++) {
    const board = boards[i];
    const children = [];

    // Loop through every shape
    for (let j = 0; j < shapes.length; j++) {
      const shape = shapes[j];

      // Check if this shape ID exists in the board's childrenId
      for (let k = 0; k < board.childrenId.length; k++) {
        if (board.childrenId[k] === shape.id) {
          children.push({
            type: shape.type,
            x: shape.x,
            y: shape.y,
            width: shape.width,
            height: shape.height,
          });
        }
      }
    }

    // Create your new board object
    const newBoard = {
      id: board.id,
      type: board.type,
      x: board.x,
      y: board.y,
      width: board.width,
      height: board.height,
      children: children,
    };

    // Add the new board to the result array
    organizedBoards.push(newBoard);
  }

  console.log(JSON.stringify(organizedBoards, null, 2));
}
