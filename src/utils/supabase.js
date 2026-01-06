import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://stomcxnchidbgobczsvr.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0b21jeG5jaGlkYmdvYmN6c3ZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MDYwOTUsImV4cCI6MjA4MzE4MjA5NX0.1432Adky3Y9HDRIMt0ksQeamyWkfFy06J77BLrj6WzM';

export const supabase = createClient(supabaseUrl, supabaseKey);