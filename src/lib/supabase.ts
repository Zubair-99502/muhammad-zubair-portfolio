import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://asmsohftuvgqjzmwbkxd.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImY5NWFhNTc5LTFlOTYtNDNmMC1iODBjLTAyMGYyNTcxMWZiNSJ9.eyJwcm9qZWN0SWQiOiJhc21zb2hmdHV2Z3Fqem13Ymt4ZCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcwOTU5MTI0LCJleHAiOjIwODYzMTkxMjQsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.Vc9bjxUI3qhl1H0u4INMz2iGrL3xKWEddEcM0K-2230';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };