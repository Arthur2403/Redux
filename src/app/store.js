import { legacy_createStore as createStore, combineReducers } from 'redux';
import { gameReducer } from '../game/gameReducer';

const rootReducer = combineReducers({
  game: gameReducer,
});

export const store = createStore(rootReducer);