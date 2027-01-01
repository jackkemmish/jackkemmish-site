import { humansTxt, serve } from '@/lib/profile/files'

export const dynamic = 'force-static'

export const GET = () => serve(humansTxt)
