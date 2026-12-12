import { NextResponse, type NextRequest } from "next/server"

import { filesApi } from "@/features/files/server/files-api"
import { isApiError } from "@/lib/api/errors"
import { FOLDER_PARAM } from "@/lib/routes"

type RouteProps = { params: Promise<{ bucketId: string }> }

/**
 * GET /buckets/<id>/files?folder=<folderId>: the files of one folder, as JSON, for the
 * bucket page. Opening a folder only changes the URL, so the browser loads its files
 * from here; the API is called on the server with the session cookie.
 */
export async function GET(request: NextRequest, { params }: RouteProps) {
  const { bucketId } = await params
  const folderId = request.nextUrl.searchParams.get(FOLDER_PARAM)
  try {
    return NextResponse.json(await filesApi.list(bucketId, folderId))
  } catch (error) {
    // e.g. 404 no access to the bucket or the folder; redirects are passed on
    if (!isApiError(error)) throw error
    return NextResponse.json(
      { message: error.message },
      { status: error.status }
    )
  }
}
