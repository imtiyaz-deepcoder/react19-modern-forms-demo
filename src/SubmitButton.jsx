import { useFormStatus } from "react-dom";

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            style={{
                marginTop: "8px",
                padding: "12px 16px",
                borderRadius: "10px",
                border: "none",
                background: pending ? "#60a5fa" : "#2563eb",
                color: "white",
                fontWeight: "bold",
                cursor: pending ? "not-allowed" : "pointer",
                opacity: pending ? 0.8 : 1,
            }}
        >
            {pending ? "Submitting..." : "Submit Bid"}
        </button>
    );
}

export default SubmitButton;