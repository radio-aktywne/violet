import type { NextRequest } from "next/server";

import { pick } from "es-toolkit/object";
import { STATUS_CODES } from "http";
import { connection } from "next/server";

import type { RouteInput } from "../../../types";
import type { Keys } from "./types";

import { createUrl } from "../../../../common/generic/lib/create-url";
import { state } from "../../../../server/state/vars/state";
import { constants } from "./constants";
import { Schemas } from "./schemas";

export async function GET(
  request: NextRequest,
  { params }: RouteInput<Keys.Path>,
) {
  await connection();

  const pathParameters = await Schemas.Path.parseAsync(await params);

  const { data: listImagesData } = await state.current.apis.peony.listImages({
    query: { limit: 1, where: { id: { equals: pathParameters.id } } },
  });

  if (listImagesData === undefined)
    return new Response(STATUS_CODES[500], { status: 500 });

  const [image] = listImagesData.docs;

  if (!image?.url) return new Response(STATUS_CODES[404], { status: 404 });

  const { url: peonyUrl } = createUrl({
    host: state.current.config.apis.peony.host,
    path: state.current.config.apis.peony.path,
    port: state.current.config.apis.peony.port,
    scheme: state.current.config.apis.peony.scheme,
  });

  const fileResponse = await fetch(peonyUrl + image.url, {
    headers: pick(
      Object.fromEntries(request.headers),
      constants.headers.request,
    ),
  });

  if (fileResponse.status !== 200 && fileResponse.status !== 304)
    return new Response(STATUS_CODES[500], { status: 500 });

  return new Response(fileResponse.body, {
    headers: pick(
      Object.fromEntries(fileResponse.headers),
      constants.headers.response,
    ),
    status: fileResponse.status,
  });
}
