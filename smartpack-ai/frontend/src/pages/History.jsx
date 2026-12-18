
import React from "react";
import { Eye, Trash2 } from "lucide-react";

export default function History({
  history,
  deleteResult,
  setResult,
  setPage
}) {

  return (
    <div className="page-content">

      <div className="page-heading">
        <h1>Recommendation History</h1>
        <p>View your saved packaging recommendations.</p>
      </div>

      {history.length === 0 ? (

        <div className="empty-history">
          <h3>No recommendations saved yet.</h3>
          <p>Create and save a recommendation to see it here.</p>

          <button onClick={() => setPage("recommend")}>
            Create Recommendation
          </button>
        </div>

      ) : (

        <div className="history-table">

          <table>

            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Recommended Material</th>
                <th>Quantity</th>
                <th>Total Cost</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {history.map(item => (

                <tr key={item.id || item._id}>

                  {/* Product name */}
                  <td>
                    {item.product || item.foodName || "-"}
                  </td>

                  {/* Food category */}
                  <td>
                    {item.category || item.foodCategory || "-"}
                  </td>

                  {/* Recommended material */}
                  <td>
                    {item.material || item.recommendedMaterial || "-"}
                  </td>

                  {/* Quantity */}
                  <td>
                    {item.quantity ?? 0} kg
                  </td>

                  {/* Total packaging cost */}
                  <td>
                    ₹{item.totalCost ?? 0}
                  </td>

                  {/* Actions */}
                  <td>

                    <button
                      onClick={() => {
                        setResult({
                          ...item,
                          product: item.product || item.foodName,
                          category: item.category || item.foodCategory,
                          material: item.material || item.recommendedMaterial
                        });
                        setPage("results");
                      }}
                    >
                      <Eye size={16}/>
                    </button>

                    <button
                      onClick={() => deleteResult(item.id || item._id)}
                    >
                      <Trash2 size={16}/>
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}
