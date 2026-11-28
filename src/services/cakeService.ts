import { supabase } from "../lib/supabaseClient";

type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json | undefined };

export interface NewOrder {
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  delivery_type: string;
  delivery_address: string | null;
  delivery_date: string;
  delivery_slot: string;
  items: Json;
  total_amount: number;
  notes: string | null;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const getAvailableProducts = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_available", true);

  if (error) throw error;
  return data;
};

export const createOrder = async (order: NewOrder) => {
  const { data, error } = await supabase
    .from("orders")
    .insert(order)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const sendContactMessage = async (message: ContactMessage) => {
  const { error } = await supabase.from("contacts").insert(message);

  if (error) throw error;
};

export const getOrdersByCustomerPhone = async (customerPhone: string) => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("customer_phone", customerPhone);

  if (error) throw error;
  return data;
};

export const getOrderById = async (id: string) => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data;
};
