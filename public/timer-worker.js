// Web Worker for background timer
let timerInterval = null;
let timeRemaining = 0;

self.onmessage = function(e) {
  const { action, time } = e.data;
  
  if (action === 'start') {
    timeRemaining = time;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (timeRemaining > 0) {
        timeRemaining--;
        self.postMessage({ type: 'tick', time: timeRemaining });
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        self.postMessage({ type: 'complete' });
      }
    }, 1000);
  } else if (action === 'pause') {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  } else if (action === 'resume') {
    if (!timerInterval && timeRemaining > 0) {
      timerInterval = setInterval(() => {
        if (timeRemaining > 0) {
          timeRemaining--;
          self.postMessage({ type: 'tick', time: timeRemaining });
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          self.postMessage({ type: 'complete' });
        }
      }, 1000);
    }
  } else if (action === 'stop') {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timeRemaining = 0;
  } else if (action === 'getTime') {
    self.postMessage({ type: 'tick', time: timeRemaining });
  }
};
