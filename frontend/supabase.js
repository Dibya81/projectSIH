// FIXED: Using a more reliable URL to import the Supabase library
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// --- YOUR PROJECT DETAILS ---

// This is your unique Supabase Project URL. It is correct.
const SUPABASE_URL = 'https://eicjfowobuqdxwlsjtrw.supabase.co'; 

// This is your public key. It is correct.
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpY2pmb3dvYnVxZHh3bHNqdHJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3MjQ1ODIsImV4cCI6MjA3MzMwMDU4Mn0.dvv-WDpJSViBwb8RyDylmAtK3IwRiDR_lg_TUcrcGqc';

// ---------------------------

// This line uses your details to create the connection.
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

