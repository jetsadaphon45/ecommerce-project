import React, { useState, useEffect } from "react";
import { getOrders } from "../../api/user";
import useProjectStore from "../../store/Project-store";
import { dateFormat } from "../../utils/dateformat";
import { numberFormat } from "../../utils/number";

const HistoryCard = () => {
  const token = useProjectStore((state) => state.token);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (token) {
      hdlGetOrders(token);
    }
  }, [token]);

  const hdlGetOrders = (token) => {
    getOrders(token)
      .then((res) => {
        console.log("API RESPONSE:", res.data); // 🔥 debug

        // ✅ FIX: รองรับทั้ง 2 แบบ
        setOrders(res.data.orders || res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Not Process":
        return "bg-gray-200";
      case "Processing":
        return "bg-blue-200";
      case "Completed":
        return "bg-green-200";
      case "Cancelled":
        return "bg-red-200";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ประวัติการสั่งซื้อ</h1>

      <div className="space-y-4">
        {/* ✅ FIX: กัน .map พัง */}
        {Array.isArray(orders) &&
          orders.map((item, index) => {
            return (
              <div
                key={index}
                className="bg-gray-100 p-4 rounded-md shadow-md"
              >
                {/* Header */}
                <div className="flex justify-between mb-2">
                  <div>
                    <p className="text-sm">Order date</p>
                    <p className="font-bold">
                      {dateFormat(item.updatedAt)}
                    </p>
                  </div>

                  <div>
                    {/* ✅ FIX: รองรับ status ทั้ง 2 แบบ */}
                    <span
                      className={`${getStatusColor(
                        item.status || item.orderStatus
                      )} px-2 py-1 rounded-full`}
                    >
                      {item.status || item.orderStatus}
                    </span>
                  </div>
                </div>

                {/* Product Table */}
                <div>
                  <table className="border w-full">
                    <thead>
                      <tr className="bg-gray-200">
                        <th>สินค้า</th>
                        <th>ราคา</th>
                        <th>จำนวน</th>
                        <th>รวม</th>
                      </tr>
                    </thead>

                    <tbody>
                      {item.products?.map((product, i) => (
                        <tr key={i}>
                          <td>{product.product.title}</td>
                          <td>
                            {numberFormat(product.product.price)}
                          </td>
                          <td>{product.count}</td>
                          <td>
                            {numberFormat(
                              product.count *
                                product.product.price
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Total */}
                <div className="text-right mt-2">
                  <p>ราคาสุทธิ</p>
                  <p className="font-bold">
                    {numberFormat(item.cartTotal)}
                  </p>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default HistoryCard;