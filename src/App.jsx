import { useActionState, useOptimistic, useState } from "react";
import SubmitButton from "./SubmitButton";

const initialBids = [
  {
    id: 1,
    name: "Harry Potter",
    email: "harry@example.com",
    amount: 240000,
  },
  {
    id: 2,
    name: "Ronald Weasley",
    email: "ron@example.com",
    amount: 242000,
  },
];

async function submitBid(previousState, formData) {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const amount = Number(formData.get("amount"));

  console.log("Bid submitted:", { name, email, amount });

  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!name || !email || !amount) {
    return {
      success: false,
      message: "All fields are required.",
    };
  }

  if (amount < 240000) {
    return {
      success: false,
      message: "Bid amount must be at least $240,000.",
    };
  }

  if (email.includes("fail")) {
    return {
      success: false,
      message: "Server rejected this bid. Please try again.",
    };
  }

  return {
    success: true,
    message: "Bid submitted successfully"
  };
}

function App() {

  const [state, formAction] = useActionState(async (prev, formData) => {
    const result = await submitBid(prev, formData);

    if (result.success) {
      const newBid = {
        id: Date.now(),
        name: formData.get("name"),
        email: formData.get("email"),
        amount: Number(formData.get("amount")),
      };

      setBids((prev) => [newBid, ...prev]);
    }

    return result;
  }, null);
  const [bids, setBids] = useState(initialBids);

  const [optimisticBids, addOptimisticBid] = useOptimistic(
    bids,
    (currentBids, newBid) => [
      {
        ...newBid,
        optimistic: true,
      },
      ...currentBids,
    ]
  );

  return (

    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <p style={styles.kicker}>Demo Application (Prepared by: Imtiyaz Hirani)</p>
          <h1 style={styles.title}>Modern Forms in React 19</h1>
          <p style={styles.subtitle}>
            A small property bidding demo showing action-based form handling,
            pending UI states, and optimistic updates.
          </p>
        </header>

        <section style={styles.grid}>
          <article style={styles.card}>
            <p style={styles.label}>Property Listing</p>
            <h2 style={styles.cardTitle}>Sea View Apartment</h2>
            <p style={styles.meta}>Hogwarts, London</p>
            <p style={styles.price}>$240,000</p>
            <p style={styles.description}>
              A sample listing used to demonstrate modern form submissions in
              React 19.
            </p>
          </article>

          <article style={styles.card}>
            <p style={styles.label}>Place a Bid</p>

            <form
              action={formAction}
              style={styles.form}
              onSubmit={(e) => {
                const formData = new FormData(e.currentTarget);
                handleOptimisticSubmit(formData);
              }}
            >
              <div style={styles.field}>
                <label style={styles.labelText}>Bidder Name</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.labelText}>Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.labelText}>Bid Amount</label>
                <input
                  name="amount"
                  type="number"
                  placeholder="Enter bid amount"
                  style={styles.input}
                />
              </div>

              <SubmitButton />
              {state && (
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: state.success ? "#86efac" : "#fca5a5",
                  }}
                >
                  {state.message}
                </p>
              )}
            </form>
          </article>
        </section>

        <section style={styles.card}>
          <p style={styles.label}>Recent Bids</p>

          {optimisticBids.map((bid) => (
            <div key={bid.id} style={styles.bidItem}>
              <div>
                <p style={styles.bidName}>
                  {bid.name} {bid.optimistic ? "(Sending...)" : ""}
                </p>
                <p style={styles.bidMeta}>{bid.email}</p>
              </div>
              <strong style={styles.bidAmount}>
                ${(bid.amount)}
              </strong>
            </div>
          ))}
        </section>
      </div>
    </main>
  );

  function handleOptimisticSubmit(formData) {
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const amount = Number(formData.get("amount"));

    if (!name || !email || !amount) return;

    addOptimisticBid({
      id: Date.now(),
      name,
      email,
      amount,
    });
  }
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b1020",
    color: "#e5e7eb",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif"
  },
  container: {
    width: "100%",
    padding: "0 40px",
  },
  header: {
    marginBottom: "24px",
  },
  kicker: {
    color: "#93c5fd",
    fontSize: "14px",
    marginBottom: "8px",
  },
  title: {
    fontSize: "36px",
    margin: "0 0 12px 0",
  },
  subtitle: {
    color: "#cbd5e1",
    maxWidth: "700px",
    lineHeight: 1.6,
    margin: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    background: "#111827",
    border: "1px solid #1f2937",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  label: {
    color: "#93c5fd",
    fontSize: "14px",
    marginBottom: "10px",
  },
  cardTitle: {
    fontSize: "28px",
    margin: "0 0 8px 0",
  },
  meta: {
    color: "#cbd5e1",
    margin: "0 0 8px 0",
  },
  price: {
    fontSize: "24px",
    fontWeight: "bold",
    margin: "0 0 12px 0",
  },
  description: {
    color: "#cbd5e1",
    lineHeight: 1.6,
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  labelText: {
    fontSize: "14px",
    color: "#d1d5db",
  },
  input: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #374151",
    background: "#0f172a",
    color: "#f9fafb",
    fontSize: "14px",
  },
  button: {
    marginTop: "8px",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  bidItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "1px solid #1f2937",
  },
  bidName: {
    margin: "0 0 4px 0",
    fontWeight: 600,
  },
  bidMeta: {
    margin: 0,
    color: "#9ca3af",
    fontSize: "14px",
  },
  bidAmount: {
    fontSize: "16px",
  },
};

export default App;