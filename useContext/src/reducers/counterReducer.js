export function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };

    case 'DECREMENT':
      return { count: state.count - 1 };

    case 'MULTI':
        return{ count:state.count * action.value}

    case 'RESET':
      return { count: 0 };

    default:
      return state;
  }
}