export function themeReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return action.payload

    default:
      return state;
  }
}