'use client';

import { useEffect } from 'react';
import { supabase } from '@/supabase/supabaseClient';
export default function Test() {
  useEffect(() => {
    const test = async () => {
      const { data, error } = await supabase.from('products').select('*');
      console.log('Data:', data);
      if (error) console.error('Error:', error.message);
    };
    test();
  }, []);

  return <div>Testing Supabase...</div>;
}
