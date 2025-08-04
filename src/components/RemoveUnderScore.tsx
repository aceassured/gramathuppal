export default function RemoveUnderScore(input:string) {
    return input?.toLowerCase().replace(/_/g,' ').replace(/\b\w/g,(c)=>c.toUpperCase())
}