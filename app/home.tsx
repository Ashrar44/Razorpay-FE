import { createRazorpayOrder, getPlans, verifyPayment } from "@/api/auth";
import { styles } from "@/styles/styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import RazorpayCheckout from "react-native-razorpay";

const CGST_PERCENT = 9;
const SGST_PERCENT = 9;

export default function Home() {
  const { userName } = useLocalSearchParams<{ userName?: string }>();
  const [plans, setPlans] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [showPlans, setShowPlans] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Load plans from backend
  useEffect(() => {
    const loadUserId = async () => {
      const id = await AsyncStorage.getItem("user_id");
      setUserId(id);
    };
    loadUserId();
  }, []);

  // 🔹 Load plans
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await getPlans();
        setPlans(res.data.plans ?? []);
      } catch {
        Alert.alert("Error", "Unable to load plans");
      }
    };
    fetchPlans();
  }, []);


  // 🔹 Logout
  const handleLogout = async() => {
    await AsyncStorage.clear();
    router.replace("/login");
  };

  // 🔢 GST CALCULATIONS
  const baseAmount = selectedPlan ? selectedPlan.plan_amount : 0;
  const cgstAmount = (baseAmount * CGST_PERCENT) / 100;
  const sgstAmount = (baseAmount * SGST_PERCENT) / 100;
  const totalAmount = baseAmount + cgstAmount + sgstAmount;

    // 🔥 PAY NOW — IN-APP RAZORPAY
  const handlePayNow = async () => {
    if (!selectedPlan || !userId) return;

    try {
      setLoading(true);

      // 1️⃣ Create order from backend
      const res = await createRazorpayOrder(
        userId,
        selectedPlan.plan_id
      );

      if (!res.data.success) {
        Alert.alert("Error", res.data.message);
        return;
      }

      // 2️⃣ Use ONLY backend response
    const {
      order_id,
      key_id,
      currency
    } = res.data;

    const options = {
      key: key_id,                 // ✅ FROM BACKEND
      order_id: order_id,           // ✅ FROM BACKEND
      amount: Math.round(totalAmount * 100),         // Razorpay expects paise
      currency: currency,
      name: "GenSharp Solutions Pvt. Ltd.",
      description: selectedPlan.plan_name,
      prefill: {
        name: userName || "User",
      },
      theme: { color: "#3399cc" },
    };

    RazorpayCheckout.open(options)
      .then(async (data) => {
        // 3️⃣ Verify payment (backend only has secret)
        await verifyPayment({
          user_id: userId,
          razorpay_order_id: data.razorpay_order_id,
          razorpay_payment_id: data.razorpay_payment_id,
          razorpay_signature: data.razorpay_signature,
        });

        Alert.alert("Success", "Payment successful");
      })
      .catch(() => {
        Alert.alert("Cancelled", "Payment cancelled");
      });

  } catch (err) {
    Alert.alert("Error", "Payment failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <View style={styles.container}>

      {/* 🔹 Welcome + Logout */}
      <View style={styles.welcomeRow}>
        <Text style={styles.welcomeText}>
          Welcome, {userName || "User"} 👋
        </Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* 🔹 Select Plan */}
      <TouchableOpacity
        style={styles.selectPlanBtn}
        onPress={() => setShowPlans(!showPlans)}
      >
        <Text style={styles.selectPlanText}>
          {selectedPlan 
      ? `${selectedPlan.plan_name} - ₹${selectedPlan.plan_amount}` 
      : "Select Plan"}
        </Text>
      </TouchableOpacity>

      {/* 🔹 Plan Options */}
      {showPlans &&
        plans.map((plan) => (
          <TouchableOpacity
            key={plan.plan_id}
            style={styles.planOption}
            onPress={() => {
              setSelectedPlan(plan);
              setShowPlans(false);
            }}
          >
            <Text>
              {plan.plan_name} - ₹{plan.plan_amount}
            </Text>
          </TouchableOpacity>
        ))}
        {/* 🔹 GST BREAKUP */}
        {selectedPlan && (
        <View style={{ marginTop: 20 }}>
          <Text>CGST ({CGST_PERCENT}%): ₹{cgstAmount.toFixed(2)}</Text>
          <Text style={{ marginTop: 4 }}>
            SGST ({SGST_PERCENT}%): ₹{sgstAmount.toFixed(2)}
          </Text>

          <View
            style={{
              borderBottomWidth: 1,
              borderColor: "#ccc",
              marginVertical: 10,
            }}
          />

          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Total: ₹{totalAmount.toFixed(2)}
          </Text>
        </View>
      )}

      {/* 🔹 Pay Now */}
      <TouchableOpacity
        style={[
          styles.payButton,
          (!selectedPlan || loading) && styles.payButtonDisabled,
        ]}
        disabled={!selectedPlan || loading}
        onPress={handlePayNow}
      >
        <Text style={styles.payButtonText}>
          {loading ? "Processing..." : "Pay Now"}
        </Text>
      </TouchableOpacity>

    </View>
  );
}
