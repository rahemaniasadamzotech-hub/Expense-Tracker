import { useState } from "react";

const ExpenseTracker = () => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);

  // Add or Update Expense
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !category || !description) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      const updatedExpenses = expenses.map((item) =>
        item.id === editId
          ? {
              ...item,
              amount,
              category,
              description,
            }
          : item
      );

      setExpenses(updatedExpenses);
      setEditId(null);
    } else {
      const newExpense = {
        id: Date.now(),
        amount,
        category,
        description,
      };

      setExpenses([...expenses, newExpense]);
    }

    setAmount("");
    setCategory("");
    setDescription("");
  };

  // Delete Expense
  const deleteExpense = (id) => {
    const newList = expenses.filter((item) => item.id !== id);
    setExpenses(newList);
  };

  // Edit Expense
  const editExpense = (expense) => {
    setAmount(expense.amount);
    setCategory(expense.category);
    setDescription(expense.description);
    setEditId(expense.id);
  };

  // Total Expense
  const totalExpense = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Other</option>
        </select>

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button>
          {editId !== null ? "Update Expense" : "Add Expense"}
        </button>
      </form>

      <h2>Expense List</h2>

      {expenses.length === 0 ? (
        <p>No Expenses Added</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Category</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((item) => (
              <tr key={item.id}>
                <td>₹{item.amount}</td>
                <td>{item.category}</td>
                <td>{item.description}</td>
                <td>
                  <button
                    className="edit"
                    onClick={() => editExpense(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteExpense(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="summary">
        <h2>Total Expense</h2>
        <h3>₹ {totalExpense}</h3>
      </div>
    </div>
  );
};

export default ExpenseTracker;