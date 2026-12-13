import local from "./photos.json";
function original(path: string, file: string) {
  return (
    (local as Record<string, string>)[path] ||
    "/images/" + file.replace(/^\//, "")
  );
}


import map from "./fast.json"

const images=map as Record<string,string[]>

export function photo(path:string,file:string){
 const src=original(path,file)
 return images[src]?.[2]||src
}

export function responsive(src:string,sizes:string){
 const a=images[src]||
 Object.values(images).find(v=>v[2]===src)

 return a?{
 src:a[1],
 srcSet:a[0]+" 520w, "+a[1]+" 960w, "+a[2]+" 1800w",
 sizes
 }:{src}
}
