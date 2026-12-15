// Logs the previous state, the action, and the next state for every dispatch.
const loggerMiddleware = (store) => (next) => (action) => {
  console.group(`Redux action: ${action.type}`);
  console.log("Previous State: ", store.getState());
  console.log("Action: ", action);
  const result = next(action);
  console.log("Next State: ", store.getState());
  console.groupEnd();
  return result;
};

export default loggerMiddleware;
