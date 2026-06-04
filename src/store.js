import { createStore } from "redux";
import reducer from "./reducers/countReducers";

const store = createStore(reducer);

export default store;