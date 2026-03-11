import { combineReducers } from "redux";
import { allReducers } from "../redux/reducers";

const rootReducer = combineReducers({
  ...allReducers,
});

export default rootReducer;
