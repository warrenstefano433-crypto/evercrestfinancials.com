 'use server';
import {redirect} from 'next/navigation';import {supabaseServer} from '../../../lib/supabase';
export async function login(formData:FormData){const email=String(formData.get('email')||'');const password=String(formData.get('password')||'');if(!email||!password)redirect('/admin/login?error=1');const sb=await supabaseServer();const {error}=await sb.auth.signInWithPassword({email,password});if(error)redirect('/admin/login?error=1');redirect('/admin')}
