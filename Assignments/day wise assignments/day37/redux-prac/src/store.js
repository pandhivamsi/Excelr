// import {configureStore}  from '@reduxjs/toolkit'
import counterReducer from './Reducer';
import {createStore} from 'redux'

const store = createStore(counterReducer);

export default store