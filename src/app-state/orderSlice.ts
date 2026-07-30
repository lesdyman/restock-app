import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type OrderState = {
  count: number
}

const initialState: OrderState = {
  count: 0,
}

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    incrementOrderByAmount: (state, action: PayloadAction<number>) => {
      state.count += action.payload
    },
  },
})

export const { incrementOrderByAmount } = orderSlice.actions
export default orderSlice.reducer
