import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('admin')
      .select('id')
      .limit(1);

    if (error) throw error;
    return NextResponse.json({ setup: (data?.length ?? 0) > 0 });
  } catch (e: any) {
    return NextResponse.json(
      { error: 'Gagal konek ke database: ' + e.message },
      { status: 500 }
    );
  }
}
