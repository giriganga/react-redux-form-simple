// src/features/form/formSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    name: "",
    email: "",
    submitted: false,
};

const formSlice = createSlice({
    name: "form",
    initialState,
    reducers: {
        updateField: (state, action) => {
            const { field, value } = action.payload;
            state[field] = value;
        },
        submitForm: (state) => {
            state.submitted = true;
        },
        resetForm: () => initialState,
    },
});

export const { updateField, submitForm, resetForm } = formSlice.actions;
export default formSlice.reducer;