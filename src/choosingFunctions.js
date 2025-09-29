export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function chooseWinner(type, setWinner, choices) {
  const noVotePercent = (100 / choices.length) / 100
  const bingo = Math.random();

  for (let i = 0; i < choices.length; i++) {
    let threshold = 0;
    for (let y = 0; y <= i; y++) {
      if (type && type==="novotes") {
        threshold += noVotePercent
      } else {
        threshold += choices[y].percentage / 100
      }
    }

    if (bingo < threshold ) {
      setWinner(choices[i].name);
      return;
    }
  }
}

export async function chooseWinnerAlternate(type, choices, setChoice, setWinner) {
  const noVotePercent = (100 / choices.length) / 100
  let index = 0;
  let delay = 200;

  while (true) {
    const randNum = Math.random();

    if (randNum <= (type && type === "novotes" ? noVotePercent : (choices[index].percentage / 100))) {
      setChoice(index, {"results": choices[index].results + 1});
    }

    await sleep(delay);
    delay *= 0.95;

    if (choices[index].results >= 10) {
      setWinner(choices[index].name)
      break;
    } else {
      if (index === choices.length -1) {
        index = 0;
      } else {
        index += 1;
      }
    }
  }
}

export async function closeVote(setCounting, choices, setChoice) {
  setCounting(false)
  for (const index in choices) {
    setChoice(index, {
      'squares': Math.round((choices[index].percentage * 10) / 100)
    })
  }
}

export async function chooseWinnerOverwatch(sleep, choices, setChoice) {
  console.log("clicked");
  // get number of total squares among choices
  let totalSquares = 0;

  for (const choice of choices) {
    totalSquares += choice.squares;
    // console.log("choice", choice);
  }
  // console.log("totalSquares", totalSquares);

  // get the winner 
  const winner = Math.round(((Math.random() * 100) * totalSquares) / 100);
  // console.log("winner", winner);

  // get the total steps (minimum 2 full turns)
  const totalSteps = (totalSquares * 2) + winner;
  // console.log("totalSteps", totalSteps);
  const timeTotal = 5000;
  // determine time per step (cubed)
  let timestampPerStep = [];
  for (let i = 0; i < totalSteps; i++) {
    const t = i / totalSteps;
    const eased = t*t*t;

    timestampPerStep.push(eased);
  }
  // console.log("timestampPerStep", timestampPerStep);

  let timePerStep = []
  for (let i = 0; i < timestampPerStep.length; i++) {
    let actualTime = 0;
    if (i === timestampPerStep.length - 1) {
      actualTime = 1 - timestampPerStep[i];
    } else {
      actualTime = timestampPerStep[i + 1] - timestampPerStep[i];
    }
    timePerStep.push(actualTime * timeTotal)
  }
  // console.log("timePerStep", timePerStep);

  let totalTime2 = 0;
  for (let i = 0; i < timePerStep.length; i++) {
    totalTime2 += timePerStep[i];
  }
  // console.log("totalTime2", totalTime2);

  // prepare each bigger step (per choice vs per square)
  let remainingStepsCount = totalSteps;
  let steps = [];
  while (remainingStepsCount > 0) {
    for (const choice of choices) {
      const iterations = remainingStepsCount >= choice.squares ? choice.squares : remainingStepsCount;
      
      let totalTime = 0;
      for (let i = 0; i < iterations; i++) {
        totalTime += timePerStep[(totalSteps -  remainingStepsCount) + i]
      }

      steps.push({
        "iterations": iterations,
        "totalTime": totalTime
      })

      remainingStepsCount -= iterations
    }
  } 
  // console.log("steps", steps);

  // run each step
  let counter = 0;
  let iterationsThrough = 0;
  for (const step of steps) {
    let last = false;
    if (iterationsThrough + step.iterations === totalSteps) {
      last = true;
    };

    setChoice(counter, {
      "winningState": true,
      "iterations": step.iterations,
      "arrayOfTimes": timePerStep.slice(iterationsThrough, iterationsThrough + step.iterations),
      "last": last
    })
    
    await sleep(step.totalTime);

    setChoice(counter, {
      "winningState": false,
      "iterations": 0,
      "arrayOfTimes": [],
      "last": false
    })

    counter === choices.length-1 ? counter = 0 : counter +=1;
    iterationsThrough += step.iterations;
  }
}