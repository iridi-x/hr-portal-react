// TODO 1: Implement loggerMiddleware with the standard Redux middleware
// signature. Log previous state, action, and next state.
// END OF TODO 1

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
