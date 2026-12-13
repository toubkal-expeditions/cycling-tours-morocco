import local from "./photos.json";
export function photo(path: string, file: string) {
  return (
    (local as Record<string, string>)[path] ||
    "/images/" + file.replace(/^\//, "")
  );
}
