// src/features/form/FormPage.jsx
import { useDispatch, useSelector } from "react-redux";
import { updateField, submitForm, resetForm } from "./formSlice";

export default function FormPage() {
    const dispatch = useDispatch();
    const { name, email, submitted } = useSelector((state) => state.form);

    const handleChange = (e) => {
        dispatch(
            updateField({
                field: e.target.name,
                value: e.target.value,
            })
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(submitForm());
    };

    return (
        <div style={{ padding: "2rem", maxWidth: "400px" }}>
            <h2>Redux Form</h2>

            {submitted ? (
                <>
                    <p><strong>Name:</strong> {name}</p>
                    <p><strong>Email:</strong> {email}</p>
                    <button onClick={() => dispatch(resetForm())}>
                        Reset
                    </button>
                </>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Name</label><br />
                        <input
                            name="name"
                            value={name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={{ marginTop: "1rem" }}>
                        <label>Email</label><br />
                        <input
                            name="email"
                            type="email"
                            value={email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button style={{ marginTop: "1rem" }} type="submit">
                        Submit
                    </button>
                </form>
            )}
        </div>
    );
}