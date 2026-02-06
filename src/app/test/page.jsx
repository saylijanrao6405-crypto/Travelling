"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase-client";

export default function TestPage() {

  const fetchExpenses = async () => {
    const { data, error } = await supabase
      .from("expenses")
      .select("*");

    if (error) {
      console.error("Error:", error.message);
    } else {
      console.log("Expenses:", data);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div>
      <h1>Check Console</h1>
      <p>Open browser console (F12)</p>
    </div>
  );
}