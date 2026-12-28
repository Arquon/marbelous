const DIFFUSOR_ID_REGEX = /^[1-9]\d{0,4}$/;

export function parseDiffusorId(raw: string) {
   if (!DIFFUSOR_ID_REGEX.test(raw)) return null;
   const id = Number(raw);
   return id <= 32767 ? id : null;
}
