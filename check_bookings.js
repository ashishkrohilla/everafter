require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const email = 'everaftermumbai@gmail.com';
  const password = '@QWERTYUIOp69';

  console.log('Logging in as admin...');
  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (signInError) {
    console.error('Sign in error:', signInError.message);
    return;
  }

  const token = signInData.session.access_token;
  console.log('Sign in success! Token obtained.');

  // Create client with the user's session token
  const userClient = createClient(supabaseUrl, supabaseKey, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  });

  console.log('\nQuerying all profiles...');
  const { data: profiles, error: profError } = await userClient
    .from('profiles')
    .select('*');

  if (profError) {
    console.error('Profiles error:', profError.message);
  } else {
    console.log('Profiles list:', profiles);
  }

  console.log('\nQuerying all bookings...');
  const { data: bookings, error: bookError } = await userClient
    .from('bookings')
    .select('*');

  if (bookError) {
    console.error('Bookings error:', bookError.message);
  } else {
    console.log('Bookings list:', bookings);
  }
}

main();
