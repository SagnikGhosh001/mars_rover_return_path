const selectPath = (command) => {
  const inverseMoves = {
    L: "R",
    R: "L",
    M: "RRMRR",
  };

  return inverseMoves[command];
};

export const returnPath = (oldPath) => {
  return [...oldPath].reverse().map(selectPath).join("");
};
