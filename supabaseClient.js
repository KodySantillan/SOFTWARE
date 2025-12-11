import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://hglpmctzrxjgrvatfpwr.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhnbHBtY3R6cnhqZ3J2YXRmcHdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNTAxMTMsImV4cCI6MjA3NzkyNjExM30._0nQMtY1RJxRY1eB3BTfJsg_BSGyKK0dgX5xY1t_xlI";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
