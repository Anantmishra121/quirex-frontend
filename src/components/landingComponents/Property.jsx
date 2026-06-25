import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import axios from "axios";
import Swal from "sweetalert2";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdSquareFoot } from "react-icons/md";

const Property = () => {
  const [listData, setListData] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
    const user = JSON.parse(localStorage.getItem("userInfo"));
    setUserData(user);
    loadRazorpayScript();
  }, []);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:9000/api/property-list",
      );
      if (response?.data?.code === 200) setListData(response?.data?.data);
    } catch (error) {
      console.error("Failed to fetch property list:", error);
      setListData([]);
    }
  };

  const location = useLocation();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    if (!price) return "Price on request";
    const numeric = Number(price.toString().replace(/[^0-9.]/g, ""));
    if (Number.isNaN(numeric)) return price;
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(numeric);
  };

  const handleBuy = async (propertyId, price) => {
    const userData = JSON.parse(localStorage.getItem("userInfo"));
    if (!userData?._id) {
      Swal.fire({
        title: "Registration Required",
        text: "Please register & login to buy a property",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Register Now",
        cancelButtonText: "Cancel",
      }).then((result) => {
        if (result.isConfirmed) navigate("/register");
      });
      return;
    }
    if (userData?.userType === "admin") {
      Swal.fire({
        title: "Access Denied",
        text: "Admins cannot buy properties",
        icon: "warning",
      });
      return;
    }
    try {
      setLoading(true);
      const numericPrice = parseFloat(price.toString().replace(/[^0-9.]/g, ""));
      const orderResponse = await axios.post(
        "http://localhost:9000/api/payment/create-order",
        {
          amount: numericPrice,
          propertyId,
          userId: userData._id,
        },
      );
      if (orderResponse?.data?.code !== 200) {
        Swal.fire({
          title: "Error",
          text: orderResponse?.data?.message,
          icon: "error",
        });
        setLoading(false);
        return;
      }
      const keyResponse = await axios.get(
        "http://localhost:9000/api/payment/get-razorpay-key",
      );
      const razorpayKey = keyResponse?.data?.data?.key;
      const { orderId, amount, currency, propertyTitle } =
        orderResponse.data.data;
      const options = {
        key: razorpayKey,
        amount,
        currency,
        name: "Quirex Real Estate",
        description: `Purchase: ${propertyTitle}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            const verifyResponse = await axios.post(
              "http://localhost:9000/api/payment/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                propertyId,
                userId: userData._id,
              },
            );
            if (verifyResponse?.data?.code === 200) {
              Swal.fire({
                title: "Success!",
                text: "Payment successful! Property purchased.",
                icon: "success",
              });
              fetchData();
            } else {
              Swal.fire({
                title: "Payment Failed",
                text: verifyResponse?.data?.message,
                icon: "error",
              });
            }
          } catch {
            Swal.fire({
              title: "Error",
              text: "Payment verification failed. Please contact support.",
              icon: "error",
            });
          }
        },
        prefill: {
          name: userData?.name || "",
          email: userData?.email || "",
          contact: userData?.contact || "",
        },
        notes: { propertyId, userId: userData._id },
        theme: { color: "#667eea" },
        modal: { ondismiss: () => setLoading(false) },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", (res) =>
        Swal.fire({
          title: "Payment Failed",
          text: res.error.description,
          icon: "error",
        }),
      );
      razorpay.open();
      setLoading(false);
    } catch {
      Swal.fire({
        title: "Error",
        text: "Something went wrong. Please try again.",
        icon: "error",
      });
      setLoading(false);
    }
  };

  return (
    <>
      {location?.pathname !== "/" && <NavBar />}

      <section className="min-h-screen bg-slate-50 px-4 py-16">
        {/* Section header */}
        <div className="mx-auto mb-10 max-w-7xl text-center">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-amber-500">
            Handpicked homes
          </span>
          <h2 className="text-3xl font-bold ">Featured Properties</h2>
        </div>

        {listData.length > 0 ? (
          <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {listData.map((item, index) => (
              <article
                key={item?._id || index}
                className="group flex flex-col overflow-hidden  border ">
                {/* Image block */}
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img
                    src={`http://localhost:9000/img/${item?.pic}`}
                    alt={item?.title || "Property listing"}
                    className="h-full w-full object-cover "
                  />

                  {/* Price overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/55 to-transparent px-3 pb-2 pt-6">
                    <span className="text-base font-semibold tracking-tight text-white">
                      {formatPrice(item?.price)}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col px-4 pt-3 pb-4 gap-2">
                  {/* Title */}
                  <h3 className=" font-semibold text-slate-800">
                    {item?.title}
                  </h3>

                  {/* Description */}
                  <p className="  text-slate-500">{item?.description}</p>

                  {/* Meta row */}
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <FaMapMarkerAlt className="shrink-0 text-amber-400" />
                      <span className="">
                        {item?.location || "Prime location"}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MdSquareFoot className=" text-amber-400" />
                      <span>{item?.area || "N/A"}</span>
                    </span>
                  </div>

                  {/* CTA */}
                  <div className="mt-1">
                    {userData?.userType !== "admin" ? (
                      <button
                        onClick={() => handleBuy(item?._id, item?.price)}
                        disabled={loading}
                        className="w-full rounded-lg bg-[#1e3a5f] py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#142944] active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-60">
                        {loading ? "Processing…" : "Buy Now"}
                      </button>
                    ) : (
                      <span className="block w-full rounded-lg bg-emerald-50 py-2.5 text-center text-[12px] font-semibold text-emerald-700">
                        Admin View
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center">
            <p className="text-slate-400">No properties listed yet.</p>
          </div>
        )}
      </section>
    </>
  );
};

export default Property;
