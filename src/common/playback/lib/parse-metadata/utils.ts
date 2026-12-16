import { attempt } from "es-toolkit/util";

import { dayjs } from "../../../dates/vars/dayjs";
import { constants } from "./constants";

function decodePicture(picture: string) {
  const { dimensions, length, type } = constants.picture.sizes;

  const binary = atob(picture);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  const view = new DataView(bytes.buffer);

  const mimeLength = view.getUint32(type);
  const mimeStart = type + length;
  const mime = binary.slice(mimeStart, mimeStart + mimeLength);

  const descriptionLength = view.getUint32(mimeStart + mimeLength);
  const descriptionStart = mimeStart + mimeLength + length;

  const dataStart = descriptionStart + descriptionLength + dimensions + length;
  const dataLength = view.getUint32(dataStart - length);
  const data = binary.slice(dataStart, dataStart + dataLength);

  return `data:${mime};base64,${btoa(data)}`;
}

export function decodeCover(picture?: string) {
  if (picture === undefined) return undefined;

  const [, cover] = attempt(() => decodePicture(picture));

  return cover ?? undefined;
}

export function getTiming(start?: string, end?: string) {
  if (start === undefined || end === undefined) return undefined;

  return { end: dayjs(end).unix(), start: dayjs(start).unix() };
}
